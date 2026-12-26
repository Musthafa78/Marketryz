-- Marketryz: run once in the Supabase SQL editor.
create extension if not exists pgcrypto;
create type app_role as enum ('admin','editor','sales','recruiter','viewer');
create table profiles (id uuid primary key references auth.users on delete cascade, role app_role not null default 'viewer', created_at timestamptz default now());

create table leads (id uuid primary key default gen_random_uuid(), full_name text not null, email text not null, phone text, company text, country text, service text, description text, budget text, timeline text, contact_method text, file_path text, status text not null default 'new', owner text, notes text, consent_at timestamptz not null, created_at timestamptz default now());
create table enquiries (id uuid primary key default gen_random_uuid(), name text not null, email text, subject text not null, message text, status text default 'open', created_at timestamptz default now());
create table applications (id uuid primary key default gen_random_uuid(), full_name text not null, email text not null, phone text, role text, department text, experience text, message text, file_path text, status text default 'received', notes text, consent_at timestamptz not null, created_at timestamptz default now());
create table subscribers (id uuid primary key default gen_random_uuid(), email text unique not null, status text default 'subscribed', created_at timestamptz default now());
create table posts (id uuid primary key default gen_random_uuid(), slug text unique not null, title text not null, category text not null, excerpt text, body text, featured boolean default false, published boolean default false, created_at timestamptz default now());
create table case_studies (id uuid primary key default gen_random_uuid(), slug text unique not null, title text not null, industry text, technology text, service text, challenge text, solution text, architecture text, stack text, approach text, impact text, published boolean default false, created_at timestamptz default now());
create table jobs (id uuid primary key default gen_random_uuid(), slug text unique not null, title text not null, department text, location text, experience text, type text, description text, published boolean default false, created_at timestamptz default now());
create table service_content (id uuid primary key default gen_random_uuid(), slug text unique not null, summary text not null, published boolean default false);
create table seo (id uuid primary key default gen_random_uuid(), path text unique not null, title text, description text);
create table knowledge (id uuid primary key default gen_random_uuid(), keywords text not null, answer text not null, link_label text, link_href text, published boolean default false);
create table media (id uuid primary key default gen_random_uuid(), name text, url text not null, alt text, created_at timestamptz default now());
create table settings (id uuid primary key default gen_random_uuid(), key text unique not null, value text);
create table page_views (id bigint generated always as identity primary key, path text not null, created_at timestamptz default now());
create table audit_logs (id uuid primary key default gen_random_uuid(), actor text not null, action text not null, resource text not null, record_id text, created_at timestamptz default now());

create index on leads (created_at desc); create index on applications (created_at desc); create index on page_views (created_at desc);

-- Deny all direct access: RLS on, no policies. Only the server's service-role key can read or write.
do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname='public' loop execute format('alter table public.%I enable row level security', t); end loop;
end $$;

insert into storage.buckets (id, name, public) values ('private','private',false), ('media','media',true) on conflict do nothing;

-- First administrator: create the user under Authentication, then:
-- insert into profiles (id, role) select id, 'admin' from auth.users where email = 'you@example.com';
