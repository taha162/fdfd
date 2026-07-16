"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

// The error page reads the language straight from the document rather than
// the i18n context: if the failure originated in the layout, the provider may
// not be mounted, and an error boundary must never throw.
const STRINGS = {
  en: {
    eyebrow: "System fault",
    title: "Something went wrong",
    body: "An unexpected error occurred while rendering this page. It has been logged",
    tryAgain: "Try again",
  },
  ar: {
    eyebrow: "خلل في النظام",
    title: "حدث خطأ ما",
    body: "حدث خطأ غير متوقع أثناء عرض هذه الصفحة. وقد سُجِّل",
    tryAgain: "أعد المحاولة",
  },
};

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [t, setT] = useState(STRINGS.en);

  useEffect(() => {
    console.error(error);
    // Reading the document language post-mount to localize the fallback is a
    // legitimate DOM-sync effect (the provider may be absent after a layout
    // error), which is exactly what this rule's docs exempt.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (document.documentElement.lang === "ar") setT(STRINGS.ar);
  }, [error]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="technical-label">{t.eyebrow}</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
        {t.title}
      </h1>
      <p className="mt-3 max-w-md text-ink-secondary">
        {t.body}
        {error.digest ? ` (${error.digest})` : ""}.
      </p>
      <Button size="lg" className="mt-8" onClick={reset}>
        {t.tryAgain}
      </Button>
    </main>
  );
}
