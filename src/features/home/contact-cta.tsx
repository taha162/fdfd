import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { content } from "@/lib/content";

export async function ContactCta() {
  const profile = await content.getProfile();

  return (
    <Section className="border-t border-line">
      <div className="relative overflow-hidden rounded-xl border border-line bg-blueprint px-6 py-14 text-center sm:px-12">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-canvas)_85%)]"
        />
        <div className="relative">
          <p className="technical-label">Communication interface</p>
          <h2 className="mx-auto mt-3 max-w-xl text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            Have a project in mind?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-ink-secondary">
            {profile.availability}.
          </p>
          <div className="mt-8">
            <Link href="/contact" className={buttonVariants({ size: "lg" })}>
              Start a conversation
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
