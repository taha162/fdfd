-- ============================================================================
-- Row Level Security
--
-- Model
--   • Anonymous visitors read published content only.
--   • Admins (rows in `admin_users`) read everything and perform all writes.
--   • `contact_messages` accepts no direct inserts — only the security-definer
--     RPC in the functions migration may write to it.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- is_admin() — security definer so it can consult admin_users regardless of
-- the caller's own policies. STABLE: evaluated once per statement.
-- ----------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ----------------------------------------------------------------------------
-- Enable RLS everywhere
-- ----------------------------------------------------------------------------
alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;
alter table public.skills enable row level security;
alter table public.experiences enable row level security;
alter table public.education enable row level security;
alter table public.certifications enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.gallery_categories enable row level security;
alter table public.gallery_images enable row level security;
alter table public.contact_messages enable row level security;

-- ----------------------------------------------------------------------------
-- admin_users — users may check their own membership; only service tooling
-- (SQL editor / migrations) manages rows, so no write policies exist.
-- ----------------------------------------------------------------------------
create policy "admin_users_select_own" on public.admin_users
  for select to authenticated
  using (user_id = (select auth.uid()));

-- ----------------------------------------------------------------------------
-- Read policies
-- ----------------------------------------------------------------------------
create policy "site_settings_read" on public.site_settings
  for select using (true);

create policy "skills_read" on public.skills
  for select using (published or public.is_admin());

create policy "experiences_read" on public.experiences
  for select using (published or public.is_admin());

create policy "education_read" on public.education
  for select using (published or public.is_admin());

create policy "certifications_read" on public.certifications
  for select using (published or public.is_admin());

create policy "projects_read" on public.projects
  for select using (status = 'published' or public.is_admin());

create policy "project_images_read" on public.project_images
  for select using (
    exists (
      select 1 from public.projects p
      where p.id = project_id
        and (p.status = 'published' or public.is_admin())
    )
  );

create policy "gallery_categories_read" on public.gallery_categories
  for select using (true);

create policy "gallery_images_read" on public.gallery_images
  for select using (published or public.is_admin());

create policy "contact_messages_read" on public.contact_messages
  for select to authenticated
  using (public.is_admin());

-- ----------------------------------------------------------------------------
-- Write policies — admin only. contact_messages has no insert policy by
-- design; update (mark as read) and delete are admin operations.
-- ----------------------------------------------------------------------------
create policy "site_settings_write" on public.site_settings
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "skills_write" on public.skills
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "experiences_write" on public.experiences
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "education_write" on public.education
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "certifications_write" on public.certifications
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "projects_write" on public.projects
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "project_images_write" on public.project_images
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "gallery_categories_write" on public.gallery_categories
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "gallery_images_write" on public.gallery_images
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "contact_messages_update" on public.contact_messages
  for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "contact_messages_delete" on public.contact_messages
  for delete to authenticated
  using (public.is_admin());
