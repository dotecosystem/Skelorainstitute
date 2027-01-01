-- 009: anyone may register in the Admin app, but gets no access until an existing admin approves.
-- Every data and storage policy checks is_admin(), so an unapproved account can read and change nothing extra.
-- Run schema.sql and the earlier migrations first, and add the FIRST admin by hand (RUN-ALL.sql Part B).

create or replace function public.list_accounts()
returns table (id uuid, email text, confirmed boolean, is_admin boolean)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return query
    select u.id, u.email::text, u.email_confirmed_at is not null, a.user_id is not null
    from auth.users u left join public.admins a on a.user_id = u.id
    order by (a.user_id is not null), u.created_at desc
    limit 200;
end $$;

create or replace function public.approve_admin(target uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if not exists (select 1 from auth.users u where u.id = target and u.email_confirmed_at is not null) then
    raise exception 'This person has not confirmed their email yet';
  end if;
  insert into public.admins (user_id) values (target) on conflict do nothing;
end $$;

create or replace function public.remove_admin(target uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  if target = auth.uid() then raise exception 'You cannot remove your own access'; end if;
  delete from public.admins where user_id = target;
end $$;

revoke all on function public.list_accounts(), public.approve_admin(uuid), public.remove_admin(uuid) from public, anon;
grant execute on function public.list_accounts(), public.approve_admin(uuid), public.remove_admin(uuid) to authenticated;
