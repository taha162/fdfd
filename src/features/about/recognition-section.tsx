import { Card } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/ui/section";
import type { Award, Workshop } from "@/lib/content";

type RecognitionSectionProps = {
  awards: Award[];
  workshops: Workshop[];
};

export function RecognitionSection({
  awards,
  workshops,
}: RecognitionSectionProps) {
  if (awards.length === 0 && workshops.length === 0) return null;

  return (
    <Section
      className="border-t border-line"
      aria-label="Recognition and workshops"
    >
      <SectionHeader index="05 / Recognition" title="Awards & workshops" />
      <div className="grid gap-8 lg:grid-cols-2">
        {awards.length > 0 ? (
          <div>
            <h3 className="mb-4 technical-label">Achievements</h3>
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
            <h3 className="mb-4 technical-label">Events & workshops</h3>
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
