-- Run in Supabase SQL Editor.
create table if not exists public.admin_allowlist (
  email text primary key,
  created_at timestamptz not null default now()
);

insert into public.admin_allowlist (email)
values ('jesushernandezh152@gmail.com')
on conflict (email) do nothing;

alter table public.admin_allowlist enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_allowlist
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

grant execute on function public.is_admin() to authenticated;

create table if not exists public.registrations (
  id text primary key,
  name text not null,
  email text not null,
  phone text not null,
  event_id text not null,
  event_name text not null,
  event_date text not null,
  category text not null,
  club text not null default '',
  checked_in boolean not null default false,
  check_in_time text,
  created_at timestamptz not null default now()
);

grant insert on public.registrations to anon, authenticated;
grant select, update on public.registrations to authenticated;

alter table public.registrations enable row level security;

drop policy if exists "Public can create registrations" on public.registrations;
create policy "Public can create registrations"
on public.registrations for insert
to anon, authenticated
with check (true);

drop policy if exists "Admins read registrations" on public.registrations;
create policy "Admins read registrations"
on public.registrations for select
to authenticated
using (public.is_admin());

drop policy if exists "Admins update registrations" on public.registrations;
create policy "Admins update registrations"
on public.registrations for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'registrations'
  ) then
    alter publication supabase_realtime add table public.registrations;
  end if;
end $$;

create or replace function public.cancel_registration(p_id text, p_email text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  deleted_count integer;
begin
  delete from public.registrations
  where id = p_id
    and lower(email) = lower(trim(p_email));

  get diagnostics deleted_count = row_count;
  return deleted_count > 0;
end;
$$;

revoke execute on function public.cancel_registration(text, text) from public;
grant execute on function public.cancel_registration(text, text) to anon, authenticated;

-- Replace or add policies for your protected tables with:
-- create policy "Admins manage protected data"
-- on public.TU_TABLA
-- for all
-- to authenticated
-- using (public.is_admin())
-- with check (public.is_admin());
