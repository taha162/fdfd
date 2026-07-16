import { Card } from "@/components/ui/card";
import { Section, SectionHeader } from "@/components/ui/section";
import type { Skill } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";

/** Preserves first-appearance order of categories from the data layer. */
function groupByCategory(skills: Skill[]): Map<string, Skill[]> {
  const groups = new Map<string, Skill[]>();
  for (const skill of skills) {
    const group = groups.get(skill.category) ?? [];
    group.push(skill);
    groups.set(skill.category, group);
  }
  return groups;
}

export async function SkillsMatrix({ skills }: { skills: Skill[] }) {
  if (skills.length === 0) return null;
  const { t } = await getI18n();
  const groups = groupByCategory(skills);

  return (
    <Section
      className="border-t border-line"
      aria-label={t.sections.skillsTitle}
    >
      <SectionHeader
        index={t.sections.skillsIndex}
        title={t.sections.skillsTitle}
        lede={t.sections.skillsLede}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[...groups.entries()].map(([category, groupSkills]) => (
          <Card key={category} className="p-5">
            <h3 className="technical-label">{category}</h3>
            <ul className="mt-4 space-y-3">
              {groupSkills.map((skill) => (
                <li key={skill.id}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-ink-secondary">{skill.name}</span>
                    {skill.level !== null ? (
                      <span className="font-mono text-xs text-ink-muted">
                        {skill.level}%
                      </span>
                    ) : null}
                  </div>
                  {skill.level !== null ? (
                    <div
                      role="meter"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={skill.level}
                      aria-label={`${skill.name} proficiency`}
                      className="mt-1.5 h-1 overflow-hidden rounded-full bg-surface-2"
                    >
                      <div
                        className="h-full bg-accent"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
