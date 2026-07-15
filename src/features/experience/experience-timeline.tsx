import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import type { Experience, ExperienceKind } from "@/lib/content";
import { formatDateRange } from "@/lib/utils";

const KIND_LABELS: Record<ExperienceKind, string> = {
  work: "Work",
  internship: "Internship",
  volunteer: "Volunteer",
};

function TimelineEntry({ experience }: { experience: Experience }) {
  return (
    <div className="relative pl-8 sm:pl-10">
      {/* Timeline node */}
      <span
        aria-hidden="true"
        className="absolute top-7 left-0 h-2.5 w-2.5 -translate-x-[4.5px] rounded-full border-2 border-accent bg-canvas"
      />
      <Card className="p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="font-semibold">{experience.role}</h3>
          <p className="font-mono text-xs text-ink-muted">
            {formatDateRange(experience.startDate, experience.endDate)}
          </p>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-sm text-accent">{experience.organization}</p>
          <Badge>{KIND_LABELS[experience.kind]}</Badge>
          {experience.location ? (
            <p className="text-xs text-ink-muted">{experience.location}</p>
          ) : null}
        </div>

        {experience.summary ? (
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
            {experience.summary}
          </p>
        ) : null}

        {experience.highlights.length > 0 ? (
          <ul className="mt-4 space-y-2">
            {experience.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-2.5 text-sm text-ink-secondary"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                />
                {highlight}
              </li>
            ))}
          </ul>
        ) : null}

        {experience.technologies.length > 0 ? (
          <ul
            aria-label="Tools and technologies"
            className="mt-5 flex flex-wrap gap-1.5"
          >
            {experience.technologies.map((tech) => (
              <li key={tech}>
                <Badge>{tech}</Badge>
              </li>
            ))}
          </ul>
        ) : null}
      </Card>
    </div>
  );
}

export function ExperienceTimeline({
  experiences,
}: {
  experiences: Experience[];
}) {
  return (
    <ol className="relative space-y-6 border-l border-line">
      {experiences.map((experience, index) => (
        <li key={experience.id}>
          <Reveal delay={Math.min(index * 0.05, 0.2)}>
            <TimelineEntry experience={experience} />
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
