import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import type { Experience, ExperienceKind } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { formatDateRange } from "@/lib/utils";

function TimelineEntry({
  experience,
  kindLabel,
}: {
  experience: Experience;
  kindLabel: string;
}) {
  return (
    <div className="relative ps-8 sm:ps-10">
      {/* Timeline node — sits on the leading edge in both directions. */}
      <span
        aria-hidden="true"
        className="absolute start-0 top-7 h-2.5 w-2.5 -translate-x-[4.5px] rounded-full border-2 border-accent bg-canvas rtl:translate-x-[4.5px]"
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
          <Badge>{kindLabel}</Badge>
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
          <ul className="mt-5 flex flex-wrap gap-1.5">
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

export async function ExperienceTimeline({
  experiences,
}: {
  experiences: Experience[];
}) {
  const { t } = await getI18n();
  const kindLabel: Record<ExperienceKind, string> = t.experienceKind;

  return (
    <ol className="relative space-y-6 border-s border-line">
      {experiences.map((experience, index) => (
        <li key={experience.id}>
          <Reveal delay={Math.min(index * 0.05, 0.2)}>
            <TimelineEntry
              experience={experience}
              kindLabel={kindLabel[experience.kind]}
            />
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
