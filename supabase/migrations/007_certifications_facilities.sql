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
