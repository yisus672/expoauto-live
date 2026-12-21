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

-- Replace or add policies for your protected tables with:
-- create policy "Admins manage protected data"
-- on public.TU_TABLA
-- for all
-- to authenticated
-- using (public.is_admin())
-- with check (public.is_admin());
