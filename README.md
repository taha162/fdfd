# Taha Jasim Mohammed Syala — Portfolio

A production-grade personal portfolio for a mechatronics engineering student and
multidisciplinary designer. The site is fully data-driven: every piece of content —
profile, projects, experience, skills, gallery — lives in Supabase and is managed
through a built-in admin dashboard. Without Supabase configured, the site runs in
**demo mode** on a CV-derived static dataset, so local development needs zero
external services.

## Features

- **Public site** — home with a lazy-loaded 3D hero (static fallback under
  `prefers-reduced-motion`), about, experience timeline, project case studies,
  filterable gallery with a keyboard-navigable lightbox, and a contact form.
- **Hardened contact pipeline** — client validation (React Hook Form + Zod),
  server-action re-validation, honeypot + time-gate spam protection, and
  database-level rate limiting (5 messages/hour per hashed IP; raw IPs are never stored).
- **Admin dashboard** (`/admin`) — Supabase Auth with an `admin_users` allow-list;
  CRUD for projects (Markdown editor, draft → publish workflow, featured flag,
  image uploads with automatic dimension extraction, manual ordering), gallery,
  experience, education, certifications, skills, site settings, and a message inbox.
- **Security by construction** — Row Level Security on every table, no service-role
  key anywhere in the app, scoped storage policies, security headers, hashed IPs.
- **SEO** — per-page metadata with canonical URLs, JSON-LD (Person, CreativeWork,
  BreadcrumbList), sitemap, robots, web manifest, and a generated Open Graph image.
- **Performance** — static + ISR rendering for all public pages, `next/image`
  AVIF/WebP optimization, code-split three.js that never blocks LCP.

## Tech stack

| Layer      | Technology                                               |
| ---------- | -------------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack), React 19             |
| Language   | TypeScript (strict)                                      |
| Styling    | Tailwind CSS v4 (design tokens in `src/app/globals.css`) |
| Motion     | Motion (`motion/react`) + CSS transitions                |
| 3D         | three.js via @react-three/fiber (hero only, lazy-loaded) |
| Data       | Supabase — Postgres, Auth, Storage                       |
| Validation | Zod (client, server actions, and data layer)             |
| Forms      | React Hook Form (public contact form), server actions    |
| Tooling    | pnpm, ESLint 9, Prettier, Husky + lint-staged            |

## Quickstart

```bash
pnpm install
cp .env.example .env.local   # optional — the site runs in demo mode without it
pnpm dev
```

Open http://localhost:3000. With no Supabase credentials the site serves the
static dataset from [src/lib/content/content-data.ts](src/lib/content/content-data.ts)
and `/admin` shows setup instructions. To go live with editable content, follow
[docs/SUPABASE-SETUP.md](docs/SUPABASE-SETUP.md).

## Scripts

| Script                         | Purpose                                    |
| ------------------------------ | ------------------------------------------ |
| `pnpm dev`                     | Development server (Turbopack)             |
| `pnpm build`                   | Production build                           |
| `pnpm start`                   | Serve the production build                 |
| `pnpm lint` / `pnpm lint:fix`  | ESLint check / autofix                     |
| `pnpm typecheck`               | TypeScript `--noEmit`                      |
| `pnpm format` / `format:check` | Prettier write / verify                    |
| `pnpm db:link`                 | Link the Supabase CLI to your project      |
| `pnpm db:push`                 | Apply `supabase/migrations` to the project |
| `pnpm db:seed`                 | Push migrations including `seed.sql`       |

## Environment variables

| Variable                        | Required | Purpose                                            |
| ------------------------------- | -------- | -------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`          | prod     | Canonical URL for metadata, sitemap, OG images     |
| `NEXT_PUBLIC_SUPABASE_URL`      | no*      | Supabase project URL (*unset = demo mode)          |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | no*      | Supabase anonymous key                             |
| `CONTACT_IP_HASH_SALT`          | prod     | Salt for hashing sender IPs in contact rate limits |

## Project structure

```
src/
  app/          # Routes only — thin wrappers over features
    (site)/     # Public pages (static + ISR)
    admin/      # Login + protected dashboard (dynamic)
  components/
    layout/     # Header, footer, skip link
    ui/         # Primitives: Button, Card, Field, Section, Markdown, …
    seo/        # JSON-LD helper
  features/     # Domain modules: hero, home, about, projects, gallery,
                # experience, contact, admin/* (UI + server actions per entity)
  lib/
    content/    # Domain types (Zod), repository interface + Supabase/static impls
    supabase/   # Browser / server / public clients
  proxy.ts      # Admin session refresh (Next 16 proxy)
supabase/
  migrations/   # Schema, RLS, functions, storage policies
  seed.sql      # CV-derived starting content
docs/           # Architecture, database, setup, deployment, content, maintenance
```

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — structure, rendering strategy, design decisions
- [docs/DATABASE.md](docs/DATABASE.md) — schema, RLS model, RPC contracts
- [docs/SUPABASE-SETUP.md](docs/SUPABASE-SETUP.md) — project setup, admin user, seeding
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — Vercel + self-hosting
- [docs/CONTENT-MANAGEMENT.md](docs/CONTENT-MANAGEMENT.md) — editing every content type
- [docs/MAINTENANCE.md](docs/MAINTENANCE.md) — routine care, scaling, extension checklist
