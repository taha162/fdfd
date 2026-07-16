import { getI18n } from "@/lib/i18n/server";

/**
 * First focusable element on every page — lets keyboard and screen-reader
 * users bypass the header navigation. `start-3` keeps it on the leading edge
 * in both LTR and RTL.
 */
export async function SkipLink() {
  const { t } = await getI18n();
  return (
    <a
      href="#main"
      className="sr-only z-100 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-ink focus:not-sr-only focus:fixed focus:start-3 focus:top-3"
    >
      {t.actions.skipToContent}
    </a>
  );
}
