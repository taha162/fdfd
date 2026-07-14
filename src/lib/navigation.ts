/** Single source of truth for site navigation (header, footer, sitemap). */
export const NAV_ITEMS = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
