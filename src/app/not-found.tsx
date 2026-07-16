import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { getI18n } from "@/lib/i18n/server";

export default async function NotFound() {
  const { t } = await getI18n();
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-blueprint px-6 text-center">
      <p className="technical-label">{t.error.notFoundEyebrow}</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
        {t.error.notFoundTitle}
      </h1>
      <p className="mt-3 max-w-md text-ink-secondary">{t.error.notFoundBody}</p>
      <Link href="/" className={`${buttonVariants({ size: "lg" })} mt-8`}>
        {t.actions.backToHome}
      </Link>
    </main>
  );
}
