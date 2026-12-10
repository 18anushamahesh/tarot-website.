-- Run in Supabase > SQL Editor
create extension if not exists pgcrypto;
create table if not exists public.client_feedback(
  id uuid primary key default gen_random_uuid(),
  name text,
  is_anonymous boolean not null default false,
  feedback text not null check (char_length(feedback) between 5 and 2000),
  rating integer check (rating between 1 and 5),
  public_consent boolean not null default false,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  check (name is null or char_length(name) <= 60)
);
create table if not exists public.admins(user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.admins enable row level security;  -- no policies: nobody can read it via the API

create or replace function public.is_admin() returns boolean
language sql security definer set search_path=public stable as
$$ select exists(select 1 from public.admins where user_id = auth.uid()) $$;

alter table public.client_feedback enable row level security;
drop policy if exists "public submit" on public.client_feedback;
drop policy if exists "public read approved" on public.client_feedback;
drop policy if exists "admin read all" on public.client_feedback;
drop policy if exists "admin update" on public.client_feedback;

create policy "public submit" on public.client_feedback for insert to anon, authenticated
  with check (status='pending' and public_consent=true);
create policy "public read approved" on public.client_feedback for select to anon, authenticated
  using (status='approved' and public_consent=true);
create policy "admin read all" on public.client_feedback for select to authenticated using (public.is_admin());
create policy "admin update" on public.client_feedback for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
-- No delete policy: deletes are blocked for everyone via the API.

-- Realtime for the homepage (optional)
alter publication supabase_realtime add table public.client_feedback;

-- AFTER creating your admin user in Authentication > Users, run (use your email):
-- insert into public.admins(user_id) select id from auth.users where email='YOUR_EMAIL';
