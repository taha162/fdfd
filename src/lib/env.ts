import { z } from "zod";

/**
 * Environment access, validated once at module load.
 *
 * `NEXT_PUBLIC_*` values must be referenced statically so Next.js can inline
 * them into the client bundle — hence the explicit object literal below.
 * Empty strings (a common `.env` artifact) are normalized to `undefined`.
 */
const optionalString = z
  .string()
  .transform((value) => (value.trim() === "" ? undefined : value.trim()))
  .optional();

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: optionalString.pipe(
    z.url().default("http://localhost:3000"),
  ),
  NEXT_PUBLIC_SUPABASE_URL: optionalString.pipe(z.url().optional()),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: optionalString,
});

export const publicEnv = publicEnvSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
});

/**
 * When Supabase is not configured the site runs in demo mode: public pages
 * render placeholder content from the static repository and the admin area
 * shows setup instructions instead of a login.
 */
export const isSupabaseConfigured = Boolean(
  publicEnv.NEXT_PUBLIC_SUPABASE_URL && publicEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

export const siteUrl = publicEnv.NEXT_PUBLIC_SITE_URL;
