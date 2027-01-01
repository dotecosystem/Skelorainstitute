-- =====================================================================================================
-- SKELORA: Supabase SQL, everything in one file, in the order you need it.
-- Open Supabase > SQL Editor. Run each PART separately, only when its heading says it is time.
-- Parts marked LATER are commented out on purpose (running them too early breaks the enquiry form or locks you out).
--
-- ALREADY RUN BY YOU (do not repeat): supabase/schema.sql, 001, 003, 005, 006.
-- Brand-new Supabase project instead? Run these files first, in this order:
--   supabase/schema.sql -> migrations/001_security_hardening.sql -> 003 -> 004 -> 005 -> 006 -> then PART A below.
-- =====================================================================================================


-- =====================================================================================================
-- PART A. RUN NOW (migration 007): lets the Admin app save Certifications and Facility photos.
-- Safe to run more than once.
-- =====================================================================================================
-- 007: let the Admin app manage Certifications and Facilities photos.
-- content_items.collection has a CHECK list; the two new collections must be added or the admin cannot save them.
-- Additive and re-runnable. Existing rows are untouched.
do $$
declare r record;
begin
  for r in select conname from pg_constraint
           where conrelid = 'public.content_items'::regclass and contype = 'c' and pg_get_constraintdef(oid) ilike '%collection%' loop
    execute format('alter table public.content_items drop constraint %I', r.conname);
  end loop;
end $$;
alter table public.content_items add constraint content_items_collection_check
  check (collection in ('banners','gallery','programmes','software','simulators','hiring','testimonials','articles','announcements','certifications','facilities'));
-- Rollback: drop the constraint above and re-add it without 'certifications','facilities' (delete those rows first).


-- =====================================================================================================
-- PART B. RUN NOW: make your login an administrator. Replace the e-mail with the admin user you created in
-- Supabase > Authentication > Users. Run once per admin. (If it says "0 rows", the e-mail is wrong or the user does not exist.)
-- =====================================================================================================
insert into public.admins (user_id)
select id from auth.users where email = 'REPLACE-WITH-YOUR-ADMIN-EMAIL'
on conflict do nothing;


-- =====================================================================================================
-- PART C. RUN BEFORE GOING LIVE: store the hash of the enquiry token (the website's enquiry form needs it).
--   1) Make a long random token on your computer:  openssl rand -hex 32     (or any 40+ character random string)
--   2) Put the token itself ONLY in Cloudflare Pages > Settings > Variables and Secrets as the secret ENQUIRY_TOKEN.
--   3) Get its SHA-256 (hex):  echo -n "YOUR-TOKEN" | openssl dgst -sha256     (or an online SHA-256 tool)
--   4) Replace the placeholder below with that hex, remove the leading "-- " and run.
-- Never put the token itself in this file, GitHub or the website.
-- =====================================================================================================
-- insert into private.config (key, value) values ('enquiry_token_sha256', 'PASTE-THE-SHA256-HEX-HERE')
-- on conflict (key) do update set value = excluded.value;


-- =====================================================================================================
-- PART D. LATER: run ONLY AFTER the site is live on Cloudflare AND one real enquiry sent through the live site
-- shows up in Admin > Enquiries. It closes the old direct way of writing enquiries, so only the protected
-- /api/enquiry route can add them. To run: remove the leading "-- " from every line below.
-- =====================================================================================================
-- -- 002: close direct public enquiry insertion. Run ONLY after the Pages Function (/api/enquiry) is live and a real
-- -- test enquiry has arrived through it, because after this the anon key alone can no longer write enquiries.
-- -- Requires 001 (submit_enquiry RPC + private.config token hash). Idempotent.
-- do $$
-- declare r record;
-- begin
--   -- Drop every INSERT policy that applies to anon/public on enquiries (name-independent). Admin policies are not touched.
--   for r in select policyname from pg_policies
--            where schemaname = 'public' and tablename = 'enquiries' and cmd = 'INSERT'
--              and (roles && array['anon','public']::name[] or 'authenticated' = any(roles)) loop
--     execute format('drop policy %I on public.enquiries', r.policyname);
--   end loop;
-- end $$;
-- revoke insert on public.enquiries from anon, authenticated, public;
--
-- -- the only write path is the token-gated function from 001
-- do $$
-- begin
--   if not exists (select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname = 'submit_enquiry') then
--     raise exception 'Run 001_security_hardening.sql first: public.submit_enquiry is missing';
--   end if;
--   if not exists (select 1 from private.config where key = 'enquiry_token_sha256') then
--     raise exception 'Store the enquiry token hash first (see the bottom of 001), otherwise nobody can submit enquiries';
--   end if;
-- end $$;
-- -- Verify (expect 0 rows):  select * from pg_policies where tablename='enquiries' and cmd='INSERT';
-- -- Rollback: create policy "public insert enquiries" on public.enquiries for insert to anon, authenticated with check (true);
-- --           grant insert on public.enquiries to anon, authenticated;
-- Check afterwards (should return 0 rows):  select * from pg_policies where tablename = 'enquiries' and cmd = 'INSERT';


-- =====================================================================================================
-- PART E. LAST: two-factor login for every admin (migration 004 must already be run).
--   1) Every admin: Admin app > Settings > Two-factor > set up the authenticator app, then sign out and sign in with the code.
--   2) Then run (it refuses and names anyone who has not finished step 1):
-- =====================================================================================================
-- select public.enable_mfa_enforcement();
--
-- Emergency exit if you are ever locked out (SQL editor only):
-- select public.disable_mfa_enforcement();
