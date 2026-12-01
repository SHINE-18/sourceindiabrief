-- SourceInIndia RFQ Database & Private Storage Schema
-- Run this in your Supabase SQL Editor prior to configuring production env vars.

create extension if not exists pgcrypto;

create table if not exists public.rfq_submissions (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  created_at timestamptz not null default now(),
  name text not null,
  company text not null,
  role text,
  country text not null,
  email text not null,
  phone text,
  categories text[] not null,
  description text not null,
  material text,
  qty_first text not null,
  qty_annual text,
  dest_country text not null,
  required_by text,
  standards text,
  notes text,
  basket jsonb not null default '[]'::jsonb,
  files jsonb not null default '[]'::jsonb,
  nda_requested boolean not null default false,
  consent boolean not null,
  status text not null default 'new',
  ip_hash text
);

-- Lock down Row Level Security: only server-side service role may insert or query RFQs.
alter table public.rfq_submissions enable row level security;

revoke all on table public.rfq_submissions from anon, authenticated;

-- Private storage bucket for engineering drawings (no public URLs).
insert into storage.buckets (id, name, public, file_size_limit)
values ('rfq-files', 'rfq-files', false, 52428800)
on conflict (id) do update
set public = false,
    file_size_limit = 52428800;

