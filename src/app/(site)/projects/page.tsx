import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { content } from "@/lib/content";
import { staggerDelay } from "@/lib/motion";
import { createPageMetadata } from "@/lib/seo";
import { ProjectCard } from "@/features/projects/project-card";

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: "Projects",
  description:
    "Engineering modules — case studies covering the problem, the solution and the lessons learned.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await content.getProjectSummaries();

  return (
    <Section aria-label="All projects">
      <SectionHeader
        index="01 / Engineering modules"
        title="Projects"
        lede="Every entry documents the reasoning, not just the result: problem, solution, architecture and what the work taught."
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
