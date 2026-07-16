import { Card } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/ui/section";
import type { Award, Workshop } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";

type RecognitionSectionProps = {
  awards: Award[];
  workshops: Workshop[];
};

export async function RecognitionSection({
  awards,
  workshops,
}: RecognitionSectionProps) {
  if (awards.length === 0 && workshops.length === 0) return null;
  const { t } = await getI18n();

  return (
    <Section
      className="border-t border-line"
      aria-label={t.sections.recognitionTitle}
    >
      <SectionHeader
        index={t.sections.recognitionIndex}
        title={t.sections.recognitionTitle}
      />
      <div className="grid gap-8 lg:grid-cols-2">
        {awards.length > 0 ? (
          <div>
            <h3 className="mb-4 technical-label">{t.sections.achievements}</h3>
            <ol className="space-y-3">
              {awards.map((award) => (
                <li key={award.title}>
                  <Card className="flex items-baseline justify-between gap-4 p-4">
                    <div>
                      <p className="text-sm font-medium text-ink">
                        {award.title}
                      </p>
                      {award.issuer ? (
                        <p className="mt-1 text-xs text-ink-muted">
                          {award.issuer}
                        </p>
                      ) : null}
                    </div>
                    {award.year ? (
                      <p className="shrink-0 font-mono text-xs text-ink-muted">
                        {award.year}
                      </p>
                    ) : null}
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        {workshops.length > 0 ? (
          <div>
            <h3 className="mb-4 technical-label">
              {t.sections.eventsWorkshops}
            </h3>
            <ul className="space-y-3">
              {workshops.map((workshop) => (
                <li key={workshop.title}>
                  <Card className="p-4">
                    <p className="text-sm font-medium text-ink">
                      {workshop.title}
                    </p>
                    <p className="mt-1 text-xs text-ink-muted">
                      {workshop.organizer}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
