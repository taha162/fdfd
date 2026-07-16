import Link from "next/link";

import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { staggerDelay } from "@/lib/motion";

const DESTINATIONS = [
  {
    href: "/about",
    index: "01",
    label: "About",
    description:
      "Education, skills, credentials — the system overview behind the work.",
  },
  {
    href: "/experience",
    index: "02",
    label: "Experience",
    description: "Remote design and development since 2019, mapped in order.",
  },
  {
    href: "/projects",
    index: "03",
    label: "Projects",
    description:
      "Case studies with the reasoning: problem, solution, lessons learned.",
  },
  {
    href: "/gallery",
    index: "04",
    label: "Gallery",
    description:
      "Editorial, brand, UI and photography archive with a fullscreen viewer.",
  },
  {
    href: "/contact",
    index: "05",
    label: "Contact",
    description: "Direct line — messages land straight in the inbox.",
  },
] as const;

/**
 * Wayfinding for the whole site, styled as a control-panel directory:
 * every destination one indexed card away, immediately after the hero.
 */
export function SectionDirectory() {
  return (
    <Section aria-label="Site directory">
      <SectionHeader
        index="01 / Navigation"
        title="Explore the system"
        lede="Every section of this portfolio, one card away."
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DESTINATIONS.map((destination, index) => (
          <li key={destination.href}>
            <Reveal delay={staggerDelay(index)} className="h-full">
              <SpotlightCard>
                <Card className="group relative flex h-full flex-col p-5 transition-colors duration-200 focus-within:border-accent hover:border-line-strong">
                  <div className="flex items-baseline justify-between">
                    <p className="technical-label" aria-hidden="true">
                      {destination.index}
                    </p>
                    <span
                      aria-hidden="true"
                      className="font-mono text-sm text-ink-muted transition-all duration-200 ease-precise group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transform-none"
                    >
                      →
                    </span>
                  </div>
                  <h3 className="mt-3 font-semibold transition-colors duration-200 group-hover:text-accent">
                    <Link
                      href={destination.href}
                      className="outline-none after:absolute after:inset-0"
                    >
                      {destination.label}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {destination.description}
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
