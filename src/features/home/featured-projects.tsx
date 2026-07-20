import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { content } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { staggerDelay } from "@/lib/motion";

export async function FeaturedProjects() {
  const [projects, { t }] = await Promise.all([
    content.getFeaturedProjects(),
    getI18n(),
  ]);
  if (projects.length === 0) return null;

  return (
    <Section aria-label={t.home.featuredTitle}>
      <SectionHeader
        index={t.home.featuredIndex}
        title={t.home.featuredTitle}
        lede={t.home.featuredLede}
      />
      {/* Indexed work list: number, title + tagline, stack chips. Reads as an
          editorial index rather than a tile grid — the covers still carry the
          projects page. */}
      <ul className="border-y border-line">
        {projects.map((project, index) => (
          <li key={project.id} className="border-b border-line last:border-b-0">
            <Reveal delay={staggerDelay(index)}>
              <Link
                href={`/projects/${project.slug}`}
                className="group grid gap-3 py-6 outline-none sm:grid-cols-[auto_1fr_auto] sm:items-baseline sm:gap-8"
              >
                <span
                  aria-hidden="true"
                  className="technical-label transition-colors duration-200 group-hover:text-accent"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-semibold transition-colors duration-200 group-hover:text-accent sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {project.tagline}
                  </p>
                </div>
                <span className="flex flex-wrap gap-1.5 sm:justify-end">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-10">
        <Link
          href="/projects"
          className="font-mono text-sm text-accent transition-colors hover:text-accent-bright"
        >
          {t.actions.allProjects} <span className="rtl:hidden">→</span>
          <span className="hidden rtl:inline">←</span>
        </Link>
      </div>
    </Section>
  );
}
