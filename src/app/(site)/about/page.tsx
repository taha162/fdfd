import type { Metadata } from "next";

import { Reveal } from "@/components/ui/reveal";
import { content } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { createPageMetadata } from "@/lib/seo";
import { CertificationsList } from "@/features/about/certifications-list";
import { EducationList } from "@/features/about/education-list";
import { ProfileOverview } from "@/features/about/profile-overview";
import { RecognitionSection } from "@/features/about/recognition-section";
import { SkillsMatrix } from "@/features/about/skills-matrix";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return createPageMetadata({
    title: t.sections.aboutTitle,
    description: t.meta.aboutDesc,
    path: "/about",
  });
}

export default async function AboutPage() {
  const [profile, education, skills, certifications, awards, workshops] =
    await Promise.all([
      content.getProfile(),
      content.getEducation(),
      content.getSkills(),
      content.getCertifications(),
      content.getAwards(),
      content.getWorkshops(),
    ]);

  return (
    <>
      <ProfileOverview profile={profile} />
      <Reveal>
        <EducationList education={education} />
      </Reveal>
      <Reveal>
        <SkillsMatrix skills={skills} />
      </Reveal>
      <Reveal>
        <CertificationsList certifications={certifications} />
      </Reveal>
      <Reveal>
        <RecognitionSection awards={awards} workshops={workshops} />
      </Reveal>
    </>
  );
}
