import Link from "next/link";

import { Container } from "@/components/ui/container";
import type { Profile } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { NAV_ITEMS } from "@/lib/navigation";

const SOCIAL_LABELS = {
  github: "GitHub",
  linkedin: "LinkedIn",
  x: "X",
  youtube: "YouTube",
} as const;

export async function Footer({ profile }: { profile: Profile }) {
  const { t } = await getI18n();
  const socialEntries = Object.entries(profile.socials).filter(
    (entry): entry is [keyof typeof SOCIAL_LABELS, string] => Boolean(entry[1]),
  );

  return (
    <footer className="border-t border-line">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-semibold text-ink">{profile.fullName}</p>
          <p className="mt-1 text-sm text-ink-secondary">{profile.headline}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
            {profile.missionStatement}
          </p>
        </div>

        <nav aria-label={t.footer.navigate}>
          <h2 className="technical-label">{t.footer.navigate}</h2>
          <ul className="mt-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-ink-secondary transition-colors hover:text-ink"
                >
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="technical-label">{t.footer.connect}</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                {profile.email}
              </a>
            </li>
            {socialEntries.map(([key, url]) => (
              <li key={key}>
                <a
                  href={url}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-sm text-ink-secondary transition-colors hover:text-ink"
                >
                  {SOCIAL_LABELS[key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-muted">
            © {new Date().getFullYear()} {profile.fullName}. {t.footer.rights}
          </p>
          <p className="font-mono text-[0.65rem] tracking-[0.18em] text-ink-muted uppercase">
            {t.footer.engineeredWith}
          </p>
        </Container>
      </div>
    </footer>
  );
}
