import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { SpaceBackdrop } from "@/components/layout/space-backdrop";
import { content } from "@/lib/content";
import { EnvironmentLayer } from "@/features/world/environment-layer";

/** "Taha Jasim Mohammed Syala" → "Taha Syala" for the compact header brand. */
function compactName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1]}` : fullName;
}

export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const profile = await content.getProfile();

  return (
    <>
      <SpaceBackdrop />
      <EnvironmentLayer />
      <SkipLink />
      <Header brand={compactName(profile.fullName)} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer profile={profile} />
    </>
  );
}
