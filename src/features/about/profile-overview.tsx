import { Card } from "@/components/ui/card";
import { Markdown } from "@/components/ui/markdown";
import { Section, SectionHeader } from "@/components/ui/section";
import type { Profile } from "@/lib/content";

function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-line py-2.5 text-sm last:border-b-0">
      <dt className="shrink-0 text-ink-muted">{label}</dt>
      <dd className="text-right text-ink-secondary">{value}</dd>
    </div>
  );
}

export function ProfileOverview({ profile }: { profile: Profile }) {
  return (
    <Section aria-label="System overview">
      <SectionHeader
        index="01 / System overview"
        title="About"
        lede={profile.shortBio}
      />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
        <Markdown>{profile.longBio}</Markdown>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="technical-label">Quick facts</h3>
            <dl className="mt-3">
              <FactRow label="Location" value={profile.location} />
              <FactRow label="Status" value={profile.availability} />
            </dl>
          </Card>

          <Card className="p-5">
            <h3 className="technical-label">Languages</h3>
            <dl className="mt-3">
              {profile.languages.map((language) => (
                <FactRow
                  key={language.name}
                  label={language.name}
                  value={language.level}
                />
              ))}
            </dl>
          </Card>

          <Card className="p-5">
            <h3 className="technical-label">Current focus</h3>
            <ul className="mt-3 space-y-2">
              {profile.focusAreas.map((area) => (
                <li
                  key={area}
                  className="flex gap-2.5 text-sm text-ink-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  {area}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </Section>
  );
}
