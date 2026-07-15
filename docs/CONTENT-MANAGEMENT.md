# Content management

Everything visible on the site is data. There is no hardcoded copy to edit in
components.

## How content flows

- **Demo mode** (no Supabase env vars): pages serve the CV-derived dataset in
  [`src/lib/content/content-data.ts`](../src/lib/content/content-data.ts).
  Editing that file changes the demo site; it is also the reference for
  `supabase/seed.sql`.
- **Live mode**: pages read from Supabase. Public pages are cached (ISR, ~5 min),
  but every admin save revalidates the affected pages immediately.

## Admin areas

### Settings (`/admin/settings`)

- **Profile** — name, headline, bios (long bio is Markdown), mission, location,
  availability, public email, phone (empty hides it), résumé URL, social links.
  Languages use one line per entry in the form `Language = Level`
  (e.g. `Arabic = Native`). Focus areas: one per line.
- **Hero** — eyebrow label and up to six specialty chips (one per line).
- **JSON editors** with validation on save:
  - Metrics: `[{ "label": "...", "value": "...", "hint": "..." }]`
  - Principles: `[{ "title": "...", "description": "..." }]`
  - Awards: `[{ "title": "...", "issuer": "..."|null, "year": "..."|null }]`
  - Workshops: `[{ "title": "...", "organizer": "..." }]`

### Projects (`/admin/projects`)

Each project is a case study: title, slug (`/projects/<slug>`), tagline,
technologies, optional GitHub/live links, optional metrics JSON, and five
Markdown sections (Problem, Solution, Architecture, Challenges, Lessons
learned) edited with a write/preview editor. Empty sections simply don't render.

- **Draft → Published**: new projects start as drafts, visible only in the
  admin. Publishing adds them to the listing, sitemap and (if featured) home page.
- **Featured** shows the project on the home page (first three by order).
- **Images**: JPEG/PNG/WebP/AVIF up to 10 MB; **alt text is required**; dimensions
  are extracted automatically. The first image is the cover; reorder with ↑/↓.
- **Ordering** on the list page controls the public listing order.

### Gallery (`/admin/gallery`)

Create categories (name + slug), then upload images with alt text, optional
caption, category, and date. Deleting a category keeps its images
(uncategorized). Deleting an image also removes the stored file.

### Experience / Education / Certifications / Skills

Single-page CRUD each: rows with ↑/↓ ordering, Edit (inline form), Delete, and a
published toggle (hidden rows stay in the database but never render publicly).
Skills group by free-text category and order within it; the optional 0–100 level
renders as a meter, empty level renders as a plain capability.

### Messages (`/admin/messages`)

Contact submissions, newest first: mark read/unread, delete. The dashboard shows
the unread count.

## CV → site mapping

| CV section                            | Where it lives                                     |
| ------------------------------------- | -------------------------------------------------- |
| Name, contacts, links                 | Settings → Profile (header, hero, footer, contact) |
| Education                             | Education entries → About page                     |
| Experience (4 roles)                  | Experience entries → Experience timeline           |
| Volunteering (math tutor)             | Experience entry (kind: volunteer) + a project     |
| Courses & certifications              | Certification entries → About page                 |
| Achievements                          | Settings → Awards → About page                     |
| Events / workshops                    | Settings → Workshops → About page                  |
| Technical / soft skills               | Skill entries → About skills matrix                |
| Languages                             | Settings → Profile languages → About quick facts   |
| Magazine, school app, Anas Chicken UI | Projects (case studies)                            |

## Content still awaiting the owner

- **Case-study details** — the three seeded design projects contain the marker
  line "_Detailed production notes and visuals for this case study will be added
  by the owner._" Replace it with real production notes via the project editor.
- **Gallery uploads** — the demo gallery shows `/placeholders/*.svg` "awaiting
  upload" tiles; upload real editorial/poster/UI/photography work.
- **Project images** — seeded projects have no storage images (covers fall back
  to placeholder diagrams in demo mode); upload real covers and galleries.
- **Résumé URL** — optional; set it in Settings → Profile to enable a CV download.
- **Project metrics** — optional measured results (issues shipped, users, etc.).
