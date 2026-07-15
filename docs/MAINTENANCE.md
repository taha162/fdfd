# Maintenance

## Quality gates

```bash
pnpm typecheck    # strict TS across app + tooling
pnpm lint         # ESLint (next/core-web-vitals + TS + React hooks rules)
pnpm build        # the final arbiter — must stay green
```

Husky + lint-staged run ESLint (with autofix) and Prettier on every commit;
a commit that fails lint is rejected. Fix the code, not the hook.

## Updating dependencies

```bash
pnpm outdated
pnpm update --latest          # or update selectively
pnpm typecheck ; pnpm lint ; pnpm build
```

Renovate-style cadence recommendation: monthly for minor/patch; majors (Next,
React, Tailwind, supabase-js) individually with the release notes open.
`pnpm-workspace.yaml` pins which packages may run install scripts
(`allowBuilds`) — extend it consciously, never blindly.

## Adding a new content entity (checklist)

Use **skills** as the smallest end-to-end reference.

1. Migration: table + RLS policies (`pnpm exec supabase migration new …`, then
   `pnpm db:push`).
2. Domain: Zod schema + type in `src/lib/content/types.ts`.
3. Data: method on the `ContentRepository` interface, implemented in both
   `supabase-repository.ts` and `static-repository.ts` (+ demo data in
   `content-data.ts`, cached accessor in `content/index.ts`).
4. Public UI: feature component under `src/features/<entity>/`, composed by a page.
5. Admin: `src/features/admin/<entity>/actions.ts` (+ form component) and
   `src/app/admin/(protected)/<entity>/page.tsx`; add the nav item in
   `src/features/admin/admin-nav.tsx`.
6. Docs: table in `docs/DATABASE.md`, section in `docs/CONTENT-MANAGEMENT.md`.

## Backups

Supabase runs daily backups on paid tiers; on the free tier, export periodically:

```bash
pnpm exec supabase db dump -f backup.sql
```

Storage objects (project/gallery images) are not in SQL dumps — download the two
buckets from the dashboard when doing a full backup.

## Scaling recommendations

- **Images** — uploads are capped at 10 MB, but prefer exporting web-sized
  originals (~2000 px long edge). Supabase serves storage through its CDN;
  `next/image` handles AVIF/WebP transformation and responsive sizes.
- **Analytics** — the dashboard shows content/inbox counts. For traffic
  analytics, Vercel Analytics or Plausible drop in without code changes beyond a
  script/component in the root layout.
- **Localization (Arabic/RTL)** — the content model is language-agnostic; UI
  strings live in components. A future `next-intl` pass + `dir="rtl"` handling in
  the root layout is the recommended route; the token-based design system keeps
  mirroring predictable.
- **Monitoring** — server errors surface digests via
  [`src/app/error.tsx`](../src/app/error.tsx) (logged to the host's console
  stream). Sentry's Next.js SDK is the drop-in upgrade when needed.
- **Search / more content types** — the repository pattern isolates data access;
  Postgres full-text search on `projects` is a natural first step if the project
  count grows large.
