import type { Metadata } from "next";

import { Section, SectionHeader } from "@/components/ui/section";
import { content } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { createPageMetadata } from "@/lib/seo";
import { ExperienceTimeline } from "@/features/experience/experience-timeline";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return createPageMetadata({
    title: t.sections.experienceTitle,
    description: t.meta.experienceDesc,
    path: "/experience",
  });
}

export default async function ExperiencePage() {
  const [experiences, { t }] = await Promise.all([
    content.getExperiences(),
    getI18n(),
  ]);

  return (
    <Section aria-label={t.sections.experienceTitle}>
      <SectionHeader
        index={t.sections.experienceIndex}
        title={t.sections.experienceTitle}
        lede={t.sections.experienceLede}
      />
      <ExperienceTimeline experiences={experiences} />
    </Section>
  );
}
