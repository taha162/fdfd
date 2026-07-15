# Architecture

## Layering

```
src/app          → routes only. Pages fetch data and compose feature components.
src/features     → domain modules. Each owns its UI and its server actions.
src/components   → cross-domain building blocks (ui primitives, layout, seo).
src/lib          → infrastructure: env, content data layer, supabase clients, utils.
```

Rules that keep the layering honest:

- `app/` files contain no business logic — they await data, pick components, and
  export route config/metadata.
- `features/` never import from other features' internals; shared code moves down
  into `components/` or `lib/`.
- `lib/content` is the only module that talks to the database for public content.
- Server-only modules import `server-only` so a client-side import fails the build.

## The content repository

Public content flows through a single interface,
[`ContentRepository`](../src/lib/content/repository.ts), with two implementations:

| Implementation              | Active when                     | Backed by                      |
| --------------------------- | ------------------------------- | ------------------------------ |
| `SupabaseContentRepository` | Supabase env vars present       | Postgres + Storage public URLs |
| `StaticContentRepository`   | env vars absent (**demo mode**) | `content-data.ts` (CV-derived) |

`src/lib/content/index.ts` selects the implementation once and exposes accessors
wrapped in React `cache()` so a layout and page can request the same data in one
render without duplicate queries. Every row is validated against the Zod schemas
in [`types.ts`](../src/lib/content/types.ts) — the repository returns typed,
render-ready data (image paths already resolved to URLs) or fails loudly.

Singleton settings (profile, hero, metrics, principles, awards, workshops) are
stored as JSON in `site_settings` and validated on read; missing or invalid keys
fall back to the static dataset with a logged warning, so a half-seeded database
degrades gracefully instead of taking pages down.

## Rendering strategy

| Area             | Strategy                                                           |
| ---------------- | ------------------------------------------------------------------ |
| All public pages | Static / SSG with ISR (`revalidate = 300`)                         |
| Project slugs    | `generateStaticParams` + ISR                                       |
| Admin + login    | Dynamic (cookie-bound Supabase session)                            |
| Session refresh  | [`src/proxy.ts`](../src/proxy.ts), matched to `/admin/:path*` only |

Two Supabase server clients exist deliberately:

- **public client** (`lib/supabase/public-client.ts`) — cookie-less, anonymous;
  used by the content repository so public pages stay statically renderable.
- **server client** (`lib/supabase/server-client.ts`) — cookie-bound; used by
  auth and every admin page/action.

Admin mutations call `revalidatePath` on the affected public routes, so edits go
live immediately rather than waiting for the ISR window.

## Design system

Tokens live in [`src/app/globals.css`](../src/app/globals.css) as a Tailwind v4
`@theme`: surfaces (`canvas`, `surface`, `surface-2`), hairlines (`line`,
`line-strong`), ink levels (`ink`, `ink-secondary`, `ink-muted`), one calibrated
accent, and status colors. Hierarchy comes from spacing and typography, not color
variety. Utilities `technical-label`, `bg-blueprint`, and `glass` carry the
instrument-panel identity.

Motion policy: entrance reveals communicate "loaded," transitions communicate
state — nothing moves decoratively. All motion collapses under
`prefers-reduced-motion` (global CSS override plus `useReducedMotion` in
interactive components). A `prefers-contrast: more` block raises hairline and
secondary-ink contrast.

### The 3D hero budget

three.js is expensive, so it obeys strict rules
([`features/hero`](../src/features/hero)):

1. Loaded via `next/dynamic` (`ssr: false`) — never part of the initial bundle,
   never blocks LCP (the heading is the LCP element).
2. Wireframe + basic materials only; no lights, shadows, or textures.
3. Device pixel ratio clamped to 1.5, `powerPreference: "low-power"`.
4. Frameloop set to `never` whenever the hero scrolls out of view.
5. Reduced-motion users get a static SVG schematic that mirrors the composition.

## Notable decisions

- **Markdown over WYSIWYG** — long-form content is Markdown edited with a
  write/preview editor. Portable, diff-able, and XSS-safe (`react-markdown` with
  raw HTML skipped) without a sanitizer or a heavy editor dependency.
- **Native `<dialog>` lightbox** — focus trapping, Escape handling, and backdrop
  come from the platform instead of a modal library.
- **No service-role key** — the app holds only the anon key. Admin power comes
  from an authenticated session plus RLS policies checking the `admin_users`
  allow-list; a leaked build cannot contain a master credential.
- **Index-swap ordering** — "move up/down" server actions swap normalized
  positions. Simpler and more auditable than drag-and-drop with fractional ranks,
  and it degrades gracefully without JavaScript.
- **Validation at every boundary** — Zod schemas at the form (UX), the server
  action (authority), and the database RPC (final guarantee). The contact table
  additionally accepts inserts only through its rate-limited security-definer RPC.
- **Demo mode** — the static repository keeps previews, CI, and first-run DX
  working with zero external services, and doubles as the seed-content reference.
