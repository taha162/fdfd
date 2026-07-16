import Link from "next/link";

import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { content } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { staggerDelay } from "@/lib/motion";
import { ProjectCard } from "@/features/projects/project-card";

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
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <li key={project.id}>
            <Reveal delay={staggerDelay(index)} className="h-full">
              <SpotlightCard>
                <ProjectCard project={project} />
              </SpotlightCard>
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
