import { content } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";
import { CertificationsList } from "@/features/about/certifications-list";
import { EducationList } from "@/features/about/education-list";
import { ProfileOverview } from "@/features/about/profile-overview";
import { RecognitionSection } from "@/features/about/recognition-section";
import { SkillsMatrix } from "@/features/about/skills-matrix";

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Background, education, skills and credentials — the system overview behind the work.",
  path: "/about",
});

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
      <EducationList education={education} />
      <SkillsMatrix skills={skills} />
      <CertificationsList certifications={certifications} />
      <RecognitionSection awards={awards} workshops={workshops} />
    </>
  );
}
