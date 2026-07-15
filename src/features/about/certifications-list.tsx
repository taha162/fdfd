import { Card } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/ui/section";
import type { Certification } from "@/lib/content";
import { formatMonthYear } from "@/lib/utils";

export function CertificationsList({
  certifications,
}: {
  certifications: Certification[];
}) {
  if (certifications.length === 0) return null;

  return (
    <Section className="border-t border-line" aria-label="Certifications">
      <SectionHeader
        index="04 / Credentials"
        title="Courses & certifications"
        lede="Formal training across engineering, design, languages and communication."
      />
      <ul className="grid gap-3 sm:grid-cols-2">
        {certifications.map((certification) => (
          <li key={certification.id}>
            <Card className="flex h-full items-start justify-between gap-4 p-4">
              <div>
                <h3 className="text-sm font-medium text-ink">
                  {certification.credentialUrl ? (
                    <a
                      href={certification.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent"
                    >
                      {certification.title}
                    </a>
                  ) : (
                    certification.title
                  )}
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  {certification.issuer}
                </p>
              </div>
              {certification.issueDate ? (
                <p className="shrink-0 font-mono text-xs text-ink-muted">
                  {formatMonthYear(certification.issueDate)}
                </p>
              ) : null}
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
