"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { ScrollProgress } from "@/components/layout/scroll-progress";
import { Container } from "@/components/ui/container";
import { useI18n } from "@/lib/i18n/provider";
import { SPRING_INDICATOR } from "@/lib/motion";
import { NAV_ITEMS } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/features/i18n/language-switcher";

function navLinkClasses(active: boolean): string {
  return cn(
    "block rounded-md px-3 py-2 text-sm transition-colors duration-200",
    active ? "text-ink" : "text-ink-secondary hover:text-ink",
  );
}

export function Header({ brand }: { brand: string }) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile menu on navigation — state adjustment during render
  // (the React-recommended alternative to a setState-in-effect).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  // Close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // The header sits transparent over the hero and gains its glass surface
  // only once content scrolls beneath it — elevation as a state change.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || menuOpen ? "glass" : "border-transparent",
      )}
    >
      <ScrollProgress />
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="group flex items-center gap-2.5">
          {/* Monogram — the same hexagon mark as the favicon. */}
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 shrink-0"
            fill="none"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <polygon
              points="12,2.5 20.5,7 20.5,17 12,21.5 3.5,17 3.5,7"
              className="stroke-accent transition-transform duration-500 ease-precise group-hover:rotate-[30deg] motion-reduce:transform-none"
              style={{ transformOrigin: "center" }}
            />
            <path
              d="M8.5 9h7M12 9v7"
              className="stroke-ink"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-mono text-sm font-semibold tracking-[0.18em] text-ink uppercase">
            {brand}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item, index) => {
              const active = isActive(item.href);
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={navLinkClasses(active)}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "me-1.5 font-mono text-[0.6rem] tracking-normal",
                        active ? "text-accent" : "text-ink-muted",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {t.nav[item.key]}
                  </Link>
                  {active ? (
                    reducedMotion ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-accent via-accent-bright to-transparent"
                      />
                    ) : (
                      <motion.span
                        aria-hidden="true"
                        layoutId="nav-indicator"
                        transition={SPRING_INDICATOR}
                        className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-accent via-accent-bright to-transparent"
                      />
                    )
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink-secondary transition-colors hover:text-ink md:hidden"
          >
            <span className="sr-only">
              {menuOpen ? t.actions.closeMenu : t.actions.openMenu}
            </span>
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-line md:hidden"
        >
          <Container>
            <ul className="flex flex-col py-3">
              {NAV_ITEMS.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={navLinkClasses(isActive(item.href))}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "me-2 font-mono text-[0.6rem] tracking-normal",
                        isActive(item.href) ? "text-accent" : "text-ink-muted",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
