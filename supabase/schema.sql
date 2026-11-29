create extension if not exists pgcrypto;

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  mobile text not null check (mobile ~ '^[0-9]{10}$'),
  email text not null check (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  city text not null,
  property_type text not null,
  property_area numeric(10,2) not null check (property_area > 0),
  preferred_date date,
  preferred_time text,
  design_requirements text,
  budget_range text,
  message text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('contact', 'quotation')),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  mobile text,
  subject text,
  message text not null check (char_length(message) >= 10),
  details jsonb not null default '{}'::jsonb,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.estimates (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null check (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  mobile text not null check (mobile ~ '^[0-9]{10}$'),
  total numeric(14,2) not null check (total >= 0),
  breakdown jsonb not null default '{}'::jsonb,
  inputs jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  property_type text not null default '',
  style text not null default '',
  location text not null default '',
  description text not null default '',
  images text[] not null default '{}',
  featured boolean not null default false,
  active boolean not null default true,
  demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  icon text not null default 'Home',
  image text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.property_types (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  image text,
  rooms text[] not null default '{}',
  budget_range text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.pricing (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  label text not null,
  category text not null default 'addon',
  unit text not null default 'project',
  basic numeric(14,2) not null default 0,
  standard numeric(14,2) not null default 0,
  premium numeric(14,2) not null default 0,
  luxury numeric(14,2) not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  rating integer not null check (rating between 1 and 5),
  review text not null check (char_length(review) >= 15),
  project_type text not null default '',
  avatar text,
  verified boolean not null default false,
  demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.studio_materials (
  id text primary key,
  name text not null check (char_length(name) between 2 and 120),
  category text not null default 'shutter',
  color text not null default '#d8d1c5',
  roughness numeric(4,3) not null default 0.700 check (roughness between 0 and 1),
  metalness numeric(4,3) not null default 0.020 check (metalness between 0 and 1),
  texture text,
  accent text,
  price numeric(14,2) not null default 0 check (price >= 0),
  unit text not null default 'sq m',
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.studio_rates (
  key text primary key,
  label text not null check (char_length(label) between 2 and 120),
  amount numeric(14,2) not null default 0 check (amount >= 0),
  unit text not null default 'sq m',
  category text not null default 'studio',
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.studio_configs (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  category text not null,
  layout text not null,
  config jsonb not null,
  estimate numeric(14,2) not null default 0 check (estimate >= 0),
  customer_name text not null default '',
  customer_email text not null default '',
  customer_mobile text not null default '',
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create unique index if not exists services_title_unique on public.services (lower(title));

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to anon, authenticated;

alter table public.admins enable row level security;
alter table public.bookings enable row level security;
alter table public.enquiries enable row level security;
alter table public.estimates enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.property_types enable row level security;
alter table public.pricing enable row level security;
alter table public.reviews enable row level security;
alter table public.site_content enable row level security;
alter table public.studio_materials enable row level security;
alter table public.studio_rates enable row level security;
alter table public.studio_configs enable row level security;

drop policy if exists "Admin full access" on public.admins;
create policy "Admin full access" on public.admins
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins can view own record" on public.admins;
create policy "Admins can view own record" on public.admins
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "Public can create bookings" on public.bookings;
create policy "Public can create bookings" on public.bookings
  for insert to anon, authenticated with check (true);

drop policy if exists "Admin full access" on public.bookings;
create policy "Admin full access" on public.bookings
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can create enquiries" on public.enquiries;
create policy "Public can create enquiries" on public.enquiries
  for insert to anon, authenticated with check (true);

drop policy if exists "Admin full access" on public.enquiries;
create policy "Admin full access" on public.enquiries
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can create estimates" on public.estimates;
create policy "Public can create estimates" on public.estimates
  for insert to anon, authenticated with check (true);

drop policy if exists "Admin full access" on public.estimates;
create policy "Admin full access" on public.estimates
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read active projects" on public.projects;
create policy "Public can read active projects" on public.projects
  for select to anon, authenticated using (active = true);

drop policy if exists "Admin full access" on public.projects;
create policy "Admin full access" on public.projects
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read active services" on public.services;
create policy "Public can read active services" on public.services
  for select to anon, authenticated using (active = true);

drop policy if exists "Admin full access" on public.services;
create policy "Admin full access" on public.services
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read active property types" on public.property_types;
create policy "Public can read active property types" on public.property_types
  for select to anon, authenticated using (active = true);

drop policy if exists "Admin full access" on public.property_types;
create policy "Admin full access" on public.property_types
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read active pricing" on public.pricing;
create policy "Public can read active pricing" on public.pricing
  for select to anon, authenticated using (active = true);

drop policy if exists "Admin full access" on public.pricing;
create policy "Admin full access" on public.pricing
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read verified or demo reviews" on public.reviews;
create policy "Public can read verified or demo reviews" on public.reviews
  for select to anon, authenticated using (verified = true or demo = true);

drop policy if exists "Public can submit unverified reviews" on public.reviews;
create policy "Public can submit unverified reviews" on public.reviews
  for insert to anon, authenticated with check (verified = false and demo = false);

drop policy if exists "Admin full access" on public.reviews;
create policy "Admin full access" on public.reviews
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content" on public.site_content
  for select to anon, authenticated using (true);

drop policy if exists "Admin full access" on public.site_content;
create policy "Admin full access" on public.site_content
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read active studio materials" on public.studio_materials;
create policy "Public can read active studio materials" on public.studio_materials
  for select to anon, authenticated using (active = true);

drop policy if exists "Admin full access" on public.studio_materials;
create policy "Admin full access" on public.studio_materials
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can read active studio rates" on public.studio_rates;
create policy "Public can read active studio rates" on public.studio_rates
  for select to anon, authenticated using (active = true);

drop policy if exists "Admin full access" on public.studio_rates;
create policy "Admin full access" on public.studio_rates
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public can create studio configs" on public.studio_configs;
create policy "Public can create studio configs" on public.studio_configs
  for insert to anon, authenticated with check (true);

drop policy if exists "Admin full access" on public.studio_configs;
create policy "Admin full access" on public.studio_configs
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'project-images',
  'project-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = true,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Project images are publicly readable" on storage.objects;
create policy "Project images are publicly readable" on storage.objects
  for select to anon, authenticated using (bucket_id = 'project-images');

drop policy if exists "Admins can upload project images" on storage.objects;
create policy "Admins can upload project images" on storage.objects
  for insert to authenticated with check (bucket_id = 'project-images' and public.is_admin());

drop policy if exists "Admins can update project images" on storage.objects;
create policy "Admins can update project images" on storage.objects
  for update to authenticated using (bucket_id = 'project-images' and public.is_admin())
  with check (bucket_id = 'project-images' and public.is_admin());

drop policy if exists "Admins can delete project images" on storage.objects;
create policy "Admins can delete project images" on storage.objects
  for delete to authenticated using (bucket_id = 'project-images' and public.is_admin());
