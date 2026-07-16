import { Card } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/ui/section";
import type { Certification } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { formatMonthYear } from "@/lib/utils";

export async function CertificationsList({
  certifications,
}: {
  certifications: Certification[];
}) {
  if (certifications.length === 0) return null;
  const { t } = await getI18n();

  return (
    <Section
      className="border-t border-line"
      aria-label={t.sections.credentialsTitle}
    >
      <SectionHeader
        index={t.sections.credentialsIndex}
        title={t.sections.credentialsTitle}
        lede={t.sections.credentialsLede}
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
