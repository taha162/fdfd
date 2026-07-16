import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { content } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";

export async function ContactCta() {
  const [profile, { t }] = await Promise.all([content.getProfile(), getI18n()]);

  return (
    <Section className="border-t border-line">
      <div className="relative overflow-hidden rounded-xl border border-line bg-blueprint px-6 py-14 text-center sm:px-12">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-canvas)_85%)]"
        />
        <div className="relative">
          <p className="technical-label">{t.home.ctaEyebrow}</p>
          <h2 className="mx-auto mt-3 max-w-xl text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            {t.home.ctaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-ink-secondary">
            {profile.availability}.
          </p>
          <div className="mt-8">
            <Link href="/contact" className={buttonVariants({ size: "lg" })}>
              {t.actions.startConversation}
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
