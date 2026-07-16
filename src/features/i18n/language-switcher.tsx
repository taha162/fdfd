"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import type { Locale } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

/**
 * English ⇄ Arabic toggle. Persists the choice in the `locale` cookie, applies
 * `lang`/`dir` on the document immediately for snappy feedback, then refreshes
 * so the server re-renders every string and the content layer in the new
 * language. No page reload, no route change.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const choose = (next: Locale) => {
    if (next === locale) return;
    document.cookie = `locale=${next}; path=/; max-age=31536000; samesite=lax`;
    const root = document.documentElement;
    root.lang = next;
    root.dir = next === "ar" ? "rtl" : "ltr";
    startTransition(() => router.refresh());
  };

  const base =
    "px-2 py-1 text-xs font-mono tracking-wide rounded transition-colors duration-200";

  return (
    <div
      role="group"
      aria-label={t.actions.language}
      aria-busy={isPending}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md border border-line p-0.5",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => choose("en")}
        aria-pressed={locale === "en"}
        className={cn(
          base,
          locale === "en"
            ? "bg-surface-2 text-ink"
            : "text-ink-muted hover:text-ink",
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => choose("ar")}
        aria-pressed={locale === "ar"}
        className={cn(
          base,
          "font-sans",
          locale === "ar"
            ? "bg-surface-2 text-ink"
            : "text-ink-muted hover:text-ink",
        )}
      >
        ع
      </button>
    </div>
  );
}
