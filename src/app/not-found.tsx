import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-blueprint px-6 text-center">
      <p className="technical-label">Error 404 — Signal not found</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
        This page doesn&apos;t exist
      </h1>
      <p className="mt-3 max-w-md text-ink-secondary">
        The address may have changed, or the link was mistyped. Everything
        important is reachable from the home page.
      </p>
      <Link href="/" className={`${buttonVariants({ size: "lg" })} mt-8`}>
        Back to home
      </Link>
    </main>
  );
}
