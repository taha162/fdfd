import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { content } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";

import { HeroVisual } from "./hero-visual";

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
      {/* Mobile text protection: the 3D nexus parks high behind the heading
          on narrow screens; this soft vignette keeps copy readable over any
          ring tails without dimming the scene on desktop. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_62%_at_50%_45%,rgb(11_12_14/0.66),transparent_72%)] lg:hidden"
      />
      <Container className="relative grid items-center gap-14 py-20 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:py-32">
        <div>
          <p className="mb-5 technical-label">{hero.eyebrow}</p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {profile.fullName}
          </h1>
          <p className="mt-4 text-lg font-medium text-accent sm:text-xl">
            {profile.headline}
          </p>
          <p className="mt-5 max-w-xl leading-relaxed text-ink-secondary">
            {profile.missionStatement}
          </p>

          <ul
            aria-label={t.sections.skillsTitle}
            className="mt-7 flex flex-wrap gap-2"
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

        <HeroVisual />
      </Container>
    </section>
  );
}
