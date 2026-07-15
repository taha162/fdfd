# Supabase setup

The site runs in demo mode without any of this. Follow these steps to enable the
live database, the contact inbox, and the admin dashboard.

## 1. Create the project

1. Create a project at [database.new](https://database.new) (any region; the free
   tier is sufficient).
2. From **Project Settings → API**, note the **Project URL** and the **anon
   public key**.

## 2. Apply migrations and seed

**Option A — Supabase CLI** (installed as a devDependency):

```bash
pnpm db:link          # prompts for the project ref (the subdomain of your project URL)
pnpm db:push          # applies supabase/migrations in order
pnpm db:seed          # optional: also runs supabase/seed.sql (CV starting content)
```

**Option B — Dashboard SQL editor:** open **SQL Editor** and run the contents of
each file in order:

1. `supabase/migrations/20260714090000_initial_schema.sql`
2. `supabase/migrations/20260714090100_row_level_security.sql`
3. `supabase/migrations/20260714090200_contact_and_storage.sql`
4. `supabase/seed.sql` (optional starting content)

The storage buckets (`project-images`, `gallery`) are created by migration 3 —
no manual bucket setup is needed.

## 3. Create the admin user

1. **Authentication → Users → Add user**: enter the owner's email and a strong
   password, with auto-confirm enabled.
2. Copy the new user's UUID and run in the SQL editor:

   ```sql
   insert into public.admin_users (user_id) values ('<user-uuid>');
   ```

   This step is required. Authentication alone grants nothing — every write
   policy checks membership in `admin_users`, and the app redirects
   authenticated non-admins away from the dashboard.

3. **Disable public signups** (Authentication → Sign In / Providers): the site
   has no signup flow, so nobody else should be able to create accounts.

## 4. Configure the app

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
CONTACT_IP_HASH_SALT=<output of: openssl rand -hex 32>
```

Restart `pnpm dev`, sign in at `/admin/login`, and verify the dashboard loads.

## Troubleshooting

| Symptom                                                      | Cause / fix                                                                                    |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| Login succeeds but bounces back with a "not authorized" note | The user is missing from `admin_users` — run the insert in step 3.                             |
| Uploaded images 404 on the public site                       | Migration 3 (buckets + storage policies) was not applied.                                      |
| Contact form shows "not connected yet"                       | Supabase env vars are missing at runtime — check `.env.local` / host env.                      |
| Content edits don't appear in Supabase mode                  | Confirm the app was restarted after setting env vars; demo mode ignores the database entirely. |
| `rate_limited` errors while testing the contact form         | Working as intended: 5 messages/hour per IP. Delete test rows or wait.                         |
