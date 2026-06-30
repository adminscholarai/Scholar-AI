-- ScholarAI public PDF library schema for Supabase
-- Run this in the Supabase SQL editor after enabling Auth.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  class_level text,
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.library_resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  class_level text,
  subject text not null,
  chapter text not null,
  topic text,
  kind text not null default 'Chapter PDF',
  source_name text,
  format text not null default 'PDF',
  storage_path text,
  public_url text,
  visibility text not null default 'draft' check (visibility in ('draft', 'public')),
  uploaded_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.library_resources enable row level security;

create policy "students can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "admins can read all profiles"
  on public.profiles for select
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy "students can read published resources for their class"
  on public.library_resources for select
  using (
    visibility = 'public'
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid()
      and (library_resources.class_level is null or library_resources.class_level = p.class_level)
    )
  );

create policy "admins can manage library resources"
  on public.library_resources for all
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create index if not exists library_resources_lookup_idx
  on public.library_resources (class_level, subject, chapter, visibility);

-- Storage bucket suggestion:
-- 1. Create bucket scholarai-public-library in Supabase Storage.
-- 2. Keep upload/update/delete to admins only through backend or storage policies.
-- 3. Allow reads for published resources through signed URLs or public object URLs.
