# Database

Postgres on Supabase. Migrations live in [`supabase/migrations`](../supabase/migrations)
and apply in filename order:

1. `20260714090000_initial_schema.sql` — types, tables, indexes, triggers
2. `20260714090100_row_level_security.sql` — `is_admin()`, RLS enablement, policies
3. `20260714090200_contact_and_storage.sql` — contact RPC, storage buckets + policies

Starting content: [`supabase/seed.sql`](../supabase/seed.sql) (mirrors
`src/lib/content/content-data.ts`).

## Enums

| Type              | Values                               |
| ----------------- | ------------------------------------ |
| `experience_kind` | `work`, `internship`, `volunteer`    |
| `publish_status`  | `draft`, `published` (projects only) |

## Tables

All primary keys are `uuid default gen_random_uuid()` unless noted. `sort_order`
(integer, default 0) drives manual ordering everywhere it appears.

| Table                | Purpose / notable columns                                                                                                                                                                                                                                                                                                                 |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `admin_users`        | Allow-list. `user_id uuid PK → auth.users ON DELETE CASCADE`. No write policies — managed via SQL only.                                                                                                                                                                                                                                   |
| `site_settings`      | Key/value JSON singletons. `key text PK` (`^[a-z0-9_]+$`), `value jsonb`, `updated_at` (trigger-maintained).                                                                                                                                                                                                                              |
| `skills`             | `category`, `name`, `level smallint NULL` (0–100 check), `published`.                                                                                                                                                                                                                                                                     |
| `experiences`        | `kind experience_kind`, `role`, `organization`, `location NULL`, `start_date`, `end_date NULL` (`>= start` check), `summary`, `highlights text[]`, `technologies text[]`, `published`.                                                                                                                                                    |
| `education`          | `institution`, `degree`, `field`, `location NULL`, dates with the same check, `details`, `published`.                                                                                                                                                                                                                                     |
| `certifications`     | `title`, `issuer`, **`issue_date date NULL`** (the CV lists undated certifications), `expiry_date NULL`, `credential_id NULL`, `credential_url NULL`, `published`.                                                                                                                                                                        |
| `projects`           | `slug UNIQUE` (`^[a-z0-9]+(-[a-z0-9]+)*$`), `title`, `tagline`, `status publish_status`, `featured`, five Markdown fields (`problem`, `solution`, `architecture`, `challenges`, `lessons_learned`), `technologies text[]`, `github_url/live_url NULL`, `metrics jsonb` (`[{label, value, hint?}]`), `created_at`, `updated_at` (trigger). |
| `project_images`     | `project_id → projects ON DELETE CASCADE`, `storage_path`, `alt`, `caption NULL`, **`width`/`height NOT NULL`** (> 0 — required so the UI reserves space, zero CLS).                                                                                                                                                                      |
| `gallery_categories` | `slug UNIQUE`, `name`, `description`.                                                                                                                                                                                                                                                                                                     |
| `gallery_images`     | `category_id → gallery_categories ON DELETE SET NULL` (images survive category deletion), `storage_path`, `alt`, `caption NULL`, `width`, `height`, `taken_at NULL`, `published`, `created_at`.                                                                                                                                           |
| `contact_messages`   | `name`, `email`, `subject`, `message`, `ip_hash` (salted SHA-256 — raw IPs never stored), `read_at NULL`, `created_at`. **No INSERT policy** — writes happen only through the RPC below.                                                                                                                                                  |

Indexes: `projects (status, featured, sort_order)`, `project_images (project_id,
sort_order)`, `skills (category, sort_order)`, `experiences (sort_order,
start_date desc)`, `gallery_images (category_id, sort_order)`,
`contact_messages (ip_hash, created_at desc)` and `(created_at desc)`.

Triggers: `set_updated_at()` maintains `updated_at` on `projects` and
`site_settings`.

## Authorization model

`is_admin()` — `security definer`, `stable` — returns whether `auth.uid()` exists
in `admin_users`. **Authentication is not authorization**: a user can hold a valid
session and still have no admin rights until a row is inserted into `admin_users`.

Policy pattern (RLS enabled on every table):

- **Read** — anonymous and authenticated users see published rows only
  (`published = true`, or `status = 'published'` for projects; `project_images`
  check their parent project). Admins additionally see drafts/hidden rows.
  `site_settings` and `gallery_categories` are fully readable (public content).
- **Write** — `INSERT/UPDATE/DELETE` require `is_admin()` on every content table.
- **contact_messages** — read/update/delete for admins; no insert policy at all.
- **admin_users** — users may `SELECT` their own row (the fast-path check used by
  `requireAdmin()`); no client-side writes exist.

## `submit_contact_message` RPC

```sql
submit_contact_message(p_name, p_email, p_subject, p_message, p_ip_hash) returns void
```

`security definer` — the single write path into `contact_messages`. It re-validates
all lengths/format server-side and enforces a sliding-window rate limit of
**5 messages per hour per `ip_hash`**. Errors are raised with stable messages the
application maps to friendly copy:

`invalid_name` · `invalid_email` · `invalid_subject` · `invalid_message` ·
`invalid_request` · `rate_limited`

Execution is granted to `anon` and `authenticated` only.

## Storage

| Bucket           | Access                                       | Limits                            |
| ---------------- | -------------------------------------------- | --------------------------------- |
| `project-images` | public read, admin-only insert/update/delete | 10 MB, `image/jpeg,png,webp,avif` |
| `gallery`        | public read, admin-only insert/update/delete | 10 MB, `image/jpeg,png,webp,avif` |

Project images are stored under `<project_id>/<uuid>.<ext>`; deleting a project
removes its storage folder before the row cascade. Upload actions roll back the
stored file if the metadata insert fails, keeping storage and database consistent.

## Adding a migration

```bash
pnpm exec supabase migration new my_change   # creates supabase/migrations/<ts>_my_change.sql
# write SQL, then:
pnpm db:push
```

Never edit an applied migration — add a new one. Update `docs/DATABASE.md`, the
Zod schemas in `src/lib/content/types.ts`, and both repository implementations
alongside any schema change.
