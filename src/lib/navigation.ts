/**
 * Single source of truth for site navigation (header, footer, sitemap).
 * `key` indexes the translation dictionary (`t.nav[key]`); `label` is the
 * English fallback used where the dictionary is not available.
 */
export const NAV_ITEMS = [
  { href: "/about", key: "about", label: "About" },
  { href: "/experience", key: "experience", label: "Experience" },
  { href: "/projects", key: "projects", label: "Projects" },
  { href: "/gallery", key: "gallery", label: "Gallery" },
  { href: "/contact", key: "contact", label: "Contact" },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
