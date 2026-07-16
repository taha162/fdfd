import type { Metadata } from "next";

import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { content } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { createPageMetadata } from "@/lib/seo";
import { ContactForm } from "@/features/contact/contact-form";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return createPageMetadata({
    title: t.sections.contactTitle,
    description: t.meta.contactDesc,
    path: "/contact",
  });
}

const SOCIAL_LABELS = {
  github: "GitHub",
  linkedin: "LinkedIn",
  x: "X",
  youtube: "YouTube",
} as const;

export default async function ContactPage() {
  const [profile, { t }] = await Promise.all([content.getProfile(), getI18n()]);
  const socialEntries = Object.entries(profile.socials).filter(
    (entry): entry is [keyof typeof SOCIAL_LABELS, string] => Boolean(entry[1]),
  );

  return (
    <Section aria-label={t.sections.contactTitle}>
      <SectionHeader
        index={t.sections.contactIndex}
        title={t.sections.contactTitle}
        lede={t.sections.contactLede}
      />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <Reveal className="space-y-4">
          <Card className="p-5">
            <h3 className="technical-label">{t.contact.directChannels}</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  {profile.email}
                </a>
              </li>
              {profile.phone ? (
                <li>
                  <a
                    href={`tel:${profile.phone.replace(/\s/g, "")}`}
                    className="text-ink-secondary transition-colors hover:text-ink"
                  >
                    {profile.phone}
                  </a>
                </li>
              ) : null}
              {socialEntries.map(([key, url]) => (
                <li key={key}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink-secondary transition-colors hover:text-ink"
                  >
                    {SOCIAL_LABELS[key]} ↗
                  </a>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5">
            <h3 className="technical-label">{t.sections.status}</h3>
            <p className="mt-3 flex items-start gap-2.5 text-sm text-ink-secondary">
              <span
                aria-hidden="true"
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-success"
              />
              {profile.availability}
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              {t.contact.basedIn} {profile.location}
            </p>
          </Card>
        </Reveal>

        <Reveal delay={0.08}>
          <ContactForm fallbackEmail={profile.email} />
        </Reveal>
      </div>
    </Section>
  );
}
