import { Section, SectionHeader } from "@/components/ui/section";
import { content } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";
import { ExperienceTimeline } from "@/features/experience/experience-timeline";

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: "Experience",
  description:
    "Operational history — freelance design and development work, internships and volunteering.",
  path: "/experience",
});

export default async function ExperiencePage() {
  const experiences = await content.getExperiences();

  return (
    <Section aria-label="Professional experience">
      <SectionHeader
        index="01 / Operational history"
        title="Experience"
        lede="Remote work since 2019 — what was built, for whom, and what it delivered."
      />
      <ExperienceTimeline experiences={experiences} />
    </Section>
  );
}
