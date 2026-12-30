-- ============================================================================
-- Noor & Loom Atelier — Supabase PostgreSQL + Storage Schema
-- Run this entire script ONCE in Supabase Dashboard -> SQL Editor -> New Query
-- Safe to re-run (idempotent).
-- ============================================================================

-- 1. Tables
create table if not exists public.store_settings (
  id text primary key default 'default',
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.categories (
  id text primary key,
  category_key text not null,
  title jsonb not null default '{"en":"","hi":""}'::jsonb,
  subtitle jsonb not null default '{"en":"","hi":""}'::jsonb,
  editorial_tag jsonb not null default '{"en":"","hi":""}'::jsonb,
  image_key text not null default 'hero-main',
  image_url text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.catalog_items (
  id text primary key,
  name jsonb not null default '{"en":"","hi":""}'::jsonb,
  category text not null,
  badge jsonb not null default '{"en":"","hi":""}'::jsonb,
  fabric_note jsonb not null default '{"en":"","hi":""}'::jsonb,
  fit_note jsonb not null default '{"en":"","hi":""}'::jsonb,
  sizes jsonb not null default '[]'::jsonb,
  price_optional text not null default '',
  description jsonb not null default '{"en":"","hi":""}'::jsonb,
  whatsapp_message jsonb not null default '{"en":"","hi":""}'::jsonb,
  image_key text not null default 'hero-main',
  image_url text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id text primary key,
  name text not null,
  role jsonb not null default '{"en":"","hi":""}'::jsonb,
  quote jsonb not null default '{"en":"","hi":""}'::jsonb,
  rating integer not null default 5,
  is_sample boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id text primary key,
  name text not null,
  phone text not null,
  email text not null default '',
  category text not null default '',
  message text not null,
  status text not null default 'New',
  created_at timestamptz not null default now()
);

-- 2. Enable Row Level Security (RLS)
alter table public.store_settings enable row level security;
alter table public.categories enable row level security;
alter table public.catalog_items enable row level security;
alter table public.testimonials enable row level security;
alter table public.enquiries enable row level security;

-- 3. Public Read + Authenticated Admin Write Policies
drop policy if exists "Public read store_settings" on public.store_settings;
create policy "Public read store_settings"
  on public.store_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin write store_settings" on public.store_settings;
create policy "Admin write store_settings"
  on public.store_settings for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Public read categories" on public.categories;
create policy "Public read categories"
  on public.categories for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin write categories" on public.categories;
create policy "Admin write categories"
  on public.categories for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Public read catalog_items" on public.catalog_items;
create policy "Public read catalog_items"
  on public.catalog_items for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin write catalog_items" on public.catalog_items;
create policy "Admin write catalog_items"
  on public.catalog_items for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Public read testimonials" on public.testimonials;
create policy "Public read testimonials"
  on public.testimonials for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin write testimonials" on public.testimonials;
create policy "Admin write testimonials"
  on public.testimonials for all
  to authenticated
  using (true)
  with check (true);

-- Enquiries: visitors can insert, only authenticated Admin can read/update/delete
drop policy if exists "Public insert enquiries" on public.enquiries;
create policy "Public insert enquiries"
  on public.enquiries for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admin read enquiries" on public.enquiries;
create policy "Admin read enquiries"
  on public.enquiries for select
  to authenticated
  using (true);

drop policy if exists "Admin update enquiries" on public.enquiries;
create policy "Admin update enquiries"
  on public.enquiries for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin delete enquiries" on public.enquiries;
create policy "Admin delete enquiries"
  on public.enquiries for delete
  to authenticated
  using (true);

-- 4. Storage Bucket for Boutique Photos (Hero, Logo, Catalog, Categories)
insert into storage.buckets (id, name, public)
values ('boutique-media', 'boutique-media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read boutique-media" on storage.objects;
create policy "Public read boutique-media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'boutique-media');

drop policy if exists "Admin upload boutique-media" on storage.objects;
create policy "Admin upload boutique-media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'boutique-media');

drop policy if exists "Admin update boutique-media" on storage.objects;
create policy "Admin update boutique-media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'boutique-media')
  with check (bucket_id = 'boutique-media');

drop policy if exists "Admin delete boutique-media" on storage.objects;
create policy "Admin delete boutique-media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'boutique-media');

-- 5. Enable Realtime Sync across all open devices
do $$
begin
  alter publication supabase_realtime add table public.store_settings;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.categories;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.catalog_items;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.testimonials;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.enquiries;
exception when duplicate_object then null;
end $$;
