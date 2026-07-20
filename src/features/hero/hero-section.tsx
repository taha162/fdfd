import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { content } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { cn } from "@/lib/utils";

import { HeroVisual } from "./hero-visual";

/** Scatter positions for the floating spec chips, in logical (RTL-safe) insets. */
const CHIP_POSITIONS = [
  "start-[-6%] top-[12%]",
  "end-[-4%] top-[34%]",
  "start-[0%] bottom-[24%]",
  "end-[8%] bottom-[6%]",
] as const;

export async function HeroSection() {
  const [profile, hero, { t }] = await Promise.all([
    content.getProfile(),
    content.getHero(),
    getI18n(),
  ]);

  return (
    // The technical grid behind the hero comes from the site-wide Atmosphere,
    // so the environment continues seamlessly past the section boundary.
    <section className="relative overflow-hidden border-b border-line">
      <Container className="relative grid items-center gap-14 py-20 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:py-32">
        {/* The copy floats in a liquid-glass panel so it stays crisp and
            organised over the 3D world — the object shows, blurred and dimmed,
            through and around the glass instead of fighting the text. */}
        <div className="relative max-w-2xl rounded-3xl border border-white/10 glass-panel p-6 sm:p-8">
          <p className="mb-5 technical-label">{hero.eyebrow}</p>
          {/* Editorial display scale: large and tightly leaded so the name
              stacks into a deliberate block rather than a run of text. */}
          <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-7xl">
            {profile.fullName}
          </h1>
          {/* Symmetric gradient so it reads identically in LTR and RTL. */}
          <p className="mt-4 bg-gradient-to-r from-accent-bright via-accent to-accent-bright bg-clip-text text-lg font-medium text-transparent sm:text-xl">
            {profile.headline}
          </p>
          <p className="mt-5 max-w-xl leading-relaxed text-ink-secondary">
            {profile.missionStatement}
          </p>

          {/* On desktop the same specialties are shown as chips floating around
              the 3D core, so this list collapses to screen-reader-only rather
              than disappearing. */}
          <ul
            aria-label={t.sections.skillsTitle}
            className="mt-7 flex flex-wrap gap-2 lg:sr-only"
          >
            {hero.specialties.map((specialty) => (
              <li key={specialty}>
                <Badge>{specialty}</Badge>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/projects" className={buttonVariants({ size: "lg" })}>
              {t.actions.viewProjects}
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({ variant: "secondary", size: "lg" })}
            >
              {t.actions.getInTouch}
            </Link>
          </div>

          <p className="mt-10 flex items-center gap-2.5 font-mono text-xs tracking-wide text-ink-muted">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-success"
            />
            {profile.availability} · {profile.location}
          </p>
        </div>

        <div className="relative">
          <HeroVisual />
          {/* Spec chips drifting around the core. Decorative here — the
              accessible copy lives in the panel's list above. */}
          <ul
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden lg:block"
          >
            {hero.specialties.slice(0, 4).map((specialty, index) => (
              <li
                key={specialty}
                style={{ animationDelay: `${index * -1.6}s` }}
                className={cn(
                  "chip-float absolute rounded-full border glass border-white/10 px-3.5 py-1.5 text-xs whitespace-nowrap text-ink-secondary",
                  CHIP_POSITIONS[index],
                )}
              >
                {specialty}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
