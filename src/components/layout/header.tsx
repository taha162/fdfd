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
    "block rounded-lg px-3 py-2 text-sm transition-colors duration-200",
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

  // The floating bar rides lightly over the hero and condenses into a fuller
  // glass capsule once content scrolls beneath it — elevation as a state change.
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
    <header className="sticky top-0 z-50">
      <ScrollProgress />
      <Container className="px-4 pt-3 sm:px-6 sm:pt-4">
        {/* Floating glass capsule — detached from the top edge, rounded, and
            deliberately not full-bleed. */}
        <div
          className={cn(
            "flex h-14 items-center justify-between gap-3 rounded-2xl border ps-4 pe-2 transition-[background-color,border-color,box-shadow] duration-300",
            scrolled || menuOpen
              ? "glass border-white/10 shadow-[0_12px_40px_-20px_rgb(0_0_0/0.85)]"
              : "border-white/[0.06] bg-white/[0.03] backdrop-blur-md",
          )}
        >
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
            <ul className="flex items-center gap-0.5">
              {NAV_ITEMS.map((item, index) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="relative">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative z-10 block rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200",
                        active
                          ? "text-ink"
                          : "text-ink-secondary hover:text-ink",
                      )}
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
                          className="absolute inset-0 rounded-full bg-white/[0.06] ring-1 ring-white/10 ring-inset"
                        />
                      ) : (
                        <motion.span
                          aria-hidden="true"
                          layoutId="nav-indicator"
                          transition={SPRING_INDICATOR}
                          className="absolute inset-0 rounded-full bg-white/[0.06] ring-1 ring-white/10 ring-inset"
                        />
                      )
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <LanguageSwitcher />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-ink-secondary transition-colors hover:bg-white/5 hover:text-ink md:hidden"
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
        </div>

        {menuOpen ? (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="mt-2 rounded-2xl border glass border-white/10 p-2 md:hidden"
          >
            <ul className="flex flex-col">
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
          </nav>
        ) : null}
      </Container>
    </header>
  );
}
