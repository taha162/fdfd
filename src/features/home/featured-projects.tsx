import Link from "next/link";

import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { content } from "@/lib/content";
import { staggerDelay } from "@/lib/motion";
import { ProjectCard } from "@/features/projects/project-card";

export async function FeaturedProjects() {
  const projects = await content.getFeaturedProjects();
  if (projects.length === 0) return null;

  return (
    <Section aria-labelledby="featured-projects-heading">
      <SectionHeader
        index="02 / Selected work"
        title="Featured projects"
        lede="Case studies with the reasoning behind them — problem, solution and what the work taught."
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
          All projects →
        </Link>
      </div>
    </Section>
  );
}
