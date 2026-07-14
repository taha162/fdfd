-- ============================================================================
-- Contact submission RPC + Storage buckets and policies
-- ============================================================================

-- ----------------------------------------------------------------------------
-- submit_contact_message — the only write path into contact_messages.
--
-- Security definer so it can insert despite the table having no INSERT
-- policy. Performs server-side validation and a per-IP sliding-window rate
-- limit (5 messages per hour). The application layer hashes the IP with a
-- salt before calling; raw addresses never reach the database.
--
-- Errors are raised with stable codes (P0001 + message) that the application
-- maps to user-facing copy.
-- ----------------------------------------------------------------------------
create or replace function public.submit_contact_message(
  p_name text,
  p_email text,
  p_subject text,
  p_message text,
  p_ip_hash text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  recent_count integer;
begin
  if p_name is null or char_length(trim(p_name)) not between 2 and 100 then
    raise exception 'invalid_name';
  end if;

  if p_email is null
     or char_length(p_email) > 254
     or p_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' then
    raise exception 'invalid_email';
  end if;

  if p_subject is null or char_length(trim(p_subject)) not between 3 and 150 then
    raise exception 'invalid_subject';
  end if;

  if p_message is null or char_length(trim(p_message)) not between 10 and 5000 then
    raise exception 'invalid_message';
  end if;

  if p_ip_hash is null or char_length(p_ip_hash) not between 16 and 128 then
    raise exception 'invalid_request';
  end if;

  select count(*) into recent_count
  from public.contact_messages
  where ip_hash = p_ip_hash
    and created_at > now() - interval '1 hour';

  if recent_count >= 5 then
    raise exception 'rate_limited';
  end if;

  insert into public.contact_messages (name, email, subject, message, ip_hash)
  values (
    trim(p_name),
    lower(trim(p_email)),
    trim(p_subject),
    trim(p_message),
    p_ip_hash
  );
end;
$$;

revoke all on function public.submit_contact_message(text, text, text, text, text) from public;
grant execute on function public.submit_contact_message(text, text, text, text, text)
  to anon, authenticated;

-- ----------------------------------------------------------------------------
-- Storage buckets — public read (served via CDN), admin-only writes.
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  (
    'project-images',
    'project-images',
    true,
    10485760, -- 10 MB
    array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
  ),
  (
    'gallery',
    'gallery',
    true,
    10485760,
    array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
  )
on conflict (id) do nothing;

create policy "media_public_read" on storage.objects
  for select
  using (bucket_id in ('project-images', 'gallery'));

create policy "media_admin_insert" on storage.objects
  for insert to authenticated
  with check (bucket_id in ('project-images', 'gallery') and public.is_admin());

create policy "media_admin_update" on storage.objects
  for update to authenticated
  using (bucket_id in ('project-images', 'gallery') and public.is_admin())
  with check (bucket_id in ('project-images', 'gallery') and public.is_admin());

create policy "media_admin_delete" on storage.objects
  for delete to authenticated
  using (bucket_id in ('project-images', 'gallery') and public.is_admin());
