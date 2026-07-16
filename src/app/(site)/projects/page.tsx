import type { Metadata } from "next";

import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { content } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { staggerDelay } from "@/lib/motion";
import { createPageMetadata } from "@/lib/seo";
import { ProjectCard } from "@/features/projects/project-card";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return createPageMetadata({
    title: t.sections.projectsTitle,
    description: t.meta.projectsDesc,
    path: "/projects",
  });
}

export default async function ProjectsPage() {
  const [projects, { t }] = await Promise.all([
    content.getProjectSummaries(),
    getI18n(),
  ]);

  return (
    <Section aria-label={t.sections.projectsTitle}>
      <SectionHeader
        index={t.sections.projectsIndex}
        title={t.sections.projectsTitle}
        lede={t.sections.projectsLede}
      />
      {projects.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <li key={project.id}>
              <Reveal delay={staggerDelay(index)} className="h-full">
                <SpotlightCard>
                  <ProjectCard project={project} priority={index < 3} />
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-ink-secondary">
          Projects are being documented — check back soon.
        </p>
      )}
    </Section>
  );
}
