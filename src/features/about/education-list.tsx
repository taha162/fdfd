import { Card } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/ui/section";
import type { Education } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { formatDateRange } from "@/lib/utils";

export async function EducationList({ education }: { education: Education[] }) {
  if (education.length === 0) return null;
  const { t } = await getI18n();

  return (
    <Section
      className="border-t border-line"
      aria-label={t.sections.educationTitle}
    >
      <SectionHeader
        index={t.sections.educationIndex}
        title={t.sections.educationTitle}
      />
      <ol className="space-y-4">
        {education.map((entry) => (
          <li key={entry.id}>
            <Card className="p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-semibold">{entry.institution}</h3>
                <p className="font-mono text-xs text-ink-muted">
                  {formatDateRange(entry.startDate, entry.endDate)}
                </p>
              </div>
              <p className="mt-1 text-sm text-accent">{entry.degree}</p>
              {entry.location ? (
                <p className="mt-1 text-xs text-ink-muted">{entry.location}</p>
              ) : null}
              {entry.details ? (
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {entry.details}
                </p>
              ) : null}
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}
