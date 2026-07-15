# Deployment

## Vercel (recommended)

1. Push the repository to GitHub and import it in Vercel — Next.js is detected
   automatically (build `pnpm build`, Node 20+).
2. Set the environment variables for **Production** (and Preview if desired):

   | Variable                        | Value                                                                          |
   | ------------------------------- | ------------------------------------------------------------------------------ |
   | `NEXT_PUBLIC_SITE_URL`          | `https://your-domain.com` — canonical URLs, sitemap and OG images depend on it |
   | `NEXT_PUBLIC_SUPABASE_URL`      | Supabase project URL                                                           |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key                                                              |
   | `CONTACT_IP_HASH_SALT`          | `openssl rand -hex 32`                                                         |

   Note: `NEXT_PUBLIC_SUPABASE_URL` must be present **at build time** — it feeds
   `images.remotePatterns` in [next.config.ts](../next.config.ts) (only your
   project's storage hostname is ever allowed) and it decides demo vs live mode.

3. Deploy. Public pages are static/ISR; the admin area is server-rendered.
4. After attaching a custom domain, update `NEXT_PUBLIC_SITE_URL` and redeploy so
   canonicals, the sitemap and OG URLs match the final domain.

Security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`,
`Permissions-Policy`) are set in `next.config.ts` and apply on any host.

## Self-hosting

```bash
pnpm install
pnpm build
pnpm start        # serves on :3000; put a reverse proxy with TLS in front
```

Requirements: Node >= 20.9, the same environment variables, outbound HTTPS to
Supabase. For image optimization at scale, ensure `sharp` installed its platform
binary (it ships prebuilt for common platforms).

## Post-deploy checklist

- [ ] Run Lighthouse against the production URL (Performance / A11y / BP / SEO).
- [ ] Submit `https://your-domain.com/sitemap.xml` in Google Search Console.
- [ ] Send a test message through `/contact`; confirm it arrives in
      **Admin → Messages** and that a sixth rapid message is rate-limited.
- [ ] Sign in at `/admin`, publish a draft, and confirm the public page updates
      immediately (revalidation on save).
- [ ] Verify `/robots.txt` disallows `/admin`.
