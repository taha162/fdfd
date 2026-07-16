import { JsonLd } from "@/components/seo/json-ld";
import { content } from "@/lib/content";
import { siteUrl } from "@/lib/env";
import { ContactCta } from "@/features/home/contact-cta";
import { FeaturedProjects } from "@/features/home/featured-projects";
import { MetricsStrip } from "@/features/home/metrics-strip";
import { PhilosophySection } from "@/features/home/philosophy-section";
import { SectionDirectory } from "@/features/home/section-directory";
import { SkillsMarquee } from "@/features/home/skills-marquee";
import { HeroSection } from "@/features/hero/hero-section";

export const revalidate = 300;

export default async function HomePage() {
  const profile = await content.getProfile();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.fullName,
          jobTitle: profile.headline,
          email: `mailto:${profile.email}`,
          url: siteUrl,
          address: {
            "@type": "PostalAddress",
            addressLocality: profile.location,
          },
          sameAs: Object.values(profile.socials).filter(Boolean),
        }}
      />
      <HeroSection />
      <MetricsStrip />
      <SectionDirectory />
      <SkillsMarquee />
      <FeaturedProjects />
      <PhilosophySection />
      <ContactCta />
    </>
  );
}
