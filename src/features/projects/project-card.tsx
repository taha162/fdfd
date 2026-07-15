import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { MediaImage } from "@/components/ui/media-image";
import type { ProjectSummary } from "@/lib/content";

type ProjectCardProps = {
  project: ProjectSummary;
  /** Set for above-the-fold cards so their covers load eagerly. */
  priority?: boolean;
};

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <Card className="group relative flex h-full flex-col overflow-hidden transition-colors duration-200 focus-within:border-accent hover:border-line-strong">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-canvas">
        {project.coverImage ? (
          <MediaImage
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-precise group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        ) : (
          <div className="absolute inset-0 bg-blueprint" aria-hidden="true" />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="leading-snug font-semibold">
          <Link
            href={`/projects/${project.slug}`}
            className="outline-none after:absolute after:inset-0"
          >
            {project.title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-ink-secondary">
          {project.tagline}
        </p>
        <ul
          aria-label="Technologies"
          className="mt-auto flex flex-wrap gap-1.5 pt-2"
        >
          {project.technologies.slice(0, 4).map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
