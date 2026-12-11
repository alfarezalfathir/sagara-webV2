-- Idempotent migration for dynamic Sponsors and Contact Inbox
-- Run this once inside your Supabase Project -> SQL Editor

create table if not exists public.sponsors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tier text not null default 'Supporting Partner',
  role text not null default '',
  website_url text,
  logo_url text,
  storage_path text,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.sponsors enable row level security;

drop policy if exists "Sponsors are publicly readable" on public.sponsors;
create policy "Sponsors are publicly readable"
  on public.sponsors
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Authenticated admins can insert sponsors" on public.sponsors;
create policy "Authenticated admins can insert sponsors"
  on public.sponsors
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admins can update sponsors" on public.sponsors;
create policy "Authenticated admins can update sponsors"
  on public.sponsors
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admins can delete sponsors" on public.sponsors;
create policy "Authenticated admins can delete sponsors"
  on public.sponsors
  for delete
  to authenticated
  using (true);

-- Contact Form Messages (Public can submit, only authenticated admin can read/manage)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  name text not null,
  email text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

drop policy if exists "Anyone can submit contact messages" on public.contact_messages;
create policy "Anyone can submit contact messages"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Authenticated admins can read contact messages" on public.contact_messages;
create policy "Authenticated admins can read contact messages"
  on public.contact_messages
  for select
  to authenticated
  using (true);

drop policy if exists "Authenticated admins can update contact messages" on public.contact_messages;
create policy "Authenticated admins can update contact messages"
  on public.contact_messages
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admins can delete contact messages" on public.contact_messages;
create policy "Authenticated admins can delete contact messages"
  on public.contact_messages
  for delete
  to authenticated
  using (true);
