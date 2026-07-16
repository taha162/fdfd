import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { content } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";
import { ContactForm } from "@/features/contact/contact-form";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Start a conversation — project inquiries, collaborations and questions.",
  path: "/contact",
});

const SOCIAL_LABELS = {
  github: "GitHub",
  linkedin: "LinkedIn",
  x: "X",
  youtube: "YouTube",
} as const;

export default async function ContactPage() {
  const profile = await content.getProfile();
  const socialEntries = Object.entries(profile.socials).filter(
    (entry): entry is [keyof typeof SOCIAL_LABELS, string] => Boolean(entry[1]),
  );

  return (
    <Section aria-label="Contact">
      <SectionHeader
        index="01 / Communication interface"
        title="Contact"
        lede="Project inquiries, collaborations or questions — the form goes straight to my inbox."
      />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <Reveal className="space-y-4">
          <Card className="p-5">
            <h3 className="technical-label">Direct channels</h3>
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
            <h3 className="technical-label">Status</h3>
            <p className="mt-3 flex items-start gap-2.5 text-sm text-ink-secondary">
              <span
                aria-hidden="true"
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-success"
              />
              {profile.availability}
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              Based in {profile.location}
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
