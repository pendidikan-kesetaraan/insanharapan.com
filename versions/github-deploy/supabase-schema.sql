-- Optional Supabase Schema for versions/github-deploy
-- Run in Supabase SQL Editor if you connect NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_ANON_KEY

create table if not exists public.site_config (
  id text primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.articles (
  id text primary key,
  title text not null,
  slug text unique not null,
  category text not null,
  excerpt text not null default '',
  content_html text not null default '',
  cover_image text not null default '',
  cover_alt text not null default '',
  author text not null default 'Tim Akademik Insan Harapan',
  status text not null default 'published',
  published_at text not null,
  meta_title text not null default '',
  meta_description text not null default ''
);

create table if not exists public.registrations (
  id text primary key,
  registration_code text unique not null,
  nik text not null,
  status text not null default 'Menunggu Verifikasi',
  payload jsonb not null,
  created_at timestamptz not null default now()
);

-- Create two storage buckets in Supabase Dashboard -> Storage:
-- 1) site-media (public)
-- 2) student-documents (public or signed URL)
