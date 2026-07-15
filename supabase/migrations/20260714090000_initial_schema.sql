-- ============================================================================
-- Initial schema — portfolio content model
--
-- Conventions
--   • All tables live in `public` and have RLS enabled in the next migration.
--   • Long-form text fields (problem, solution, details, …) store Markdown.
--   • `sort_order` drives manual ordering in the admin UI (ascending).
--   • Simple content uses a `published` boolean; projects use a status enum
--     because they have a real draft → published workflow.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Types
-- ----------------------------------------------------------------------------
create type public.experience_kind as enum ('work', 'internship', 'volunteer');
create type public.publish_status as enum ('draft', 'published');

-- ----------------------------------------------------------------------------
-- updated_at maintenance
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- Admin allow-list. A user may authenticate and still not be an admin;
-- every write policy checks membership in this table.
-- ----------------------------------------------------------------------------
create table public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Site settings — typed key/value store for singleton content
-- (profile, hero, metrics, seo). Values are validated with Zod at read time.
-- ----------------------------------------------------------------------------
create table public.site_settings (
  key text primary key check (key ~ '^[a-z0-9_]+$'),
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create trigger site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- Skills
-- ----------------------------------------------------------------------------
create table public.skills (
  id uuid primary key default gen_random_uuid(),
  category text not null check (char_length(category) between 1 and 60),
  name text not null check (char_length(name) between 1 and 80),
  -- Optional proficiency 0–100; null renders as an unrated capability.
  level smallint check (level between 0 and 100),
  sort_order integer not null default 0,
  published boolean not null default true
);

create index skills_category_idx on public.skills (category, sort_order);

-- ----------------------------------------------------------------------------
-- Experiences (work, internships, volunteer work)
-- ----------------------------------------------------------------------------
create table public.experiences (
  id uuid primary key default gen_random_uuid(),
  kind public.experience_kind not null default 'work',
  role text not null check (char_length(role) between 1 and 120),
  organization text not null check (char_length(organization) between 1 and 120),
  location text,
  start_date date not null,
  end_date date, -- null = current position
  summary text not null default '',
  highlights text[] not null default '{}',
  technologies text[] not null default '{}',
  sort_order integer not null default 0,
  published boolean not null default true,
  constraint experiences_dates_valid check (end_date is null or end_date >= start_date)
);

create index experiences_order_idx on public.experiences (sort_order, start_date desc);

-- ----------------------------------------------------------------------------
-- Education
-- ----------------------------------------------------------------------------
create table public.education (
  id uuid primary key default gen_random_uuid(),
  institution text not null check (char_length(institution) between 1 and 120),
  degree text not null check (char_length(degree) between 1 and 120),
  field text not null default '',
  location text,
  start_date date not null,
  end_date date, -- null = in progress
  details text not null default '',
  sort_order integer not null default 0,
  published boolean not null default true,
  constraint education_dates_valid check (end_date is null or end_date >= start_date)
);

-- ----------------------------------------------------------------------------
-- Certifications
-- ----------------------------------------------------------------------------
create table public.certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 160),
  issuer text not null check (char_length(issuer) between 1 and 120),
  -- Nullable: the source CV lists several certifications without dates.
  issue_date date,
  expiry_date date,
  credential_id text,
  credential_url text,
  sort_order integer not null default 0,
  published boolean not null default true
);

-- ----------------------------------------------------------------------------
-- Projects
-- ----------------------------------------------------------------------------
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (char_length(title) between 1 and 120),
  tagline text not null default '',
  status public.publish_status not null default 'draft',
  featured boolean not null default false,
  problem text not null default '',
  solution text not null default '',
  architecture text not null default '',
  challenges text not null default '',
  lessons_learned text not null default '',
  technologies text[] not null default '{}',
  github_url text,
  live_url text,
  -- [{ "label": "Positioning accuracy", "value": "±0.1", "unit": "mm" }, …]
  metrics jsonb not null default '[]',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index projects_listing_idx on public.projects (status, featured, sort_order);

create trigger projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- Project images (Supabase Storage paths, bucket `project-images`)
-- Dimensions are required so the frontend can reserve space (no layout shift).
-- ----------------------------------------------------------------------------
create table public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  storage_path text not null,
  alt text not null default '',
  caption text,
  width integer not null check (width > 0),
  height integer not null check (height > 0),
  sort_order integer not null default 0
);

create index project_images_project_idx on public.project_images (project_id, sort_order);

-- ----------------------------------------------------------------------------
-- Gallery
-- ----------------------------------------------------------------------------
create table public.gallery_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (char_length(name) between 1 and 80),
  description text not null default '',
  sort_order integer not null default 0
);

create table public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  -- Deleting a category keeps its images, uncategorized.
  category_id uuid references public.gallery_categories (id) on delete set null,
  storage_path text not null,
  alt text not null default '',
  caption text,
  width integer not null check (width > 0),
  height integer not null check (height > 0),
  taken_at date,
  sort_order integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create index gallery_images_category_idx on public.gallery_images (category_id, sort_order);

-- ----------------------------------------------------------------------------
-- Contact messages. Inserted exclusively through the rate-limited
-- `submit_contact_message` RPC (see the functions migration) — there is no
-- INSERT policy on this table.
-- ----------------------------------------------------------------------------
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  -- Salted SHA-256 of the sender IP; raw addresses are never stored.
  ip_hash text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index contact_messages_rate_idx on public.contact_messages (ip_hash, created_at desc);
create index contact_messages_inbox_idx on public.contact_messages (created_at desc);
