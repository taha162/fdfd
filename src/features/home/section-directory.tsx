import Link from "next/link";

import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { getI18n } from "@/lib/i18n/server";
import { staggerDelay } from "@/lib/motion";

const DESTINATIONS = [
  { href: "/about", key: "about", index: "01" },
  { href: "/experience", key: "experience", index: "02" },
  { href: "/projects", key: "projects", index: "03" },
  { href: "/gallery", key: "gallery", index: "04" },
  { href: "/contact", key: "contact", index: "05" },
] as const;

/**
 * Wayfinding for the whole site, styled as a control-panel directory:
 * every destination one indexed card away, immediately after the hero.
 */
export async function SectionDirectory() {
  const { t } = await getI18n();

  return (
    <Section aria-label={t.home.directoryTitle}>
      <SectionHeader
        index={t.home.directoryIndex}
        title={t.home.directoryTitle}
        lede={t.home.directoryLede}
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DESTINATIONS.map((destination, index) => (
          <li key={destination.href}>
            <Reveal delay={staggerDelay(index)} className="h-full">
              <SpotlightCard>
                <Card className="group relative flex h-full flex-col p-5 backdrop-blur-md transition-colors duration-200 focus-within:border-accent hover:border-line-strong">
                  <div className="flex items-baseline justify-between">
                    <p className="technical-label" aria-hidden="true">
                      {destination.index}
                    </p>
                    <span
                      aria-hidden="true"
                      className="font-mono text-sm text-ink-muted transition-all duration-200 ease-precise group-hover:text-accent rtl:rotate-180"
                    >
                      →
                    </span>
                  </div>
                  <h3 className="mt-3 font-semibold transition-colors duration-200 group-hover:text-accent">
                    <Link
                      href={destination.href}
                      className="outline-none after:absolute after:inset-0"
                    >
                      {t.nav[destination.key]}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {t.home.directory[destination.key]}
                  </p>
                </Card>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
