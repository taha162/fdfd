/**
 * First focusable element on every page — lets keyboard and screen-reader
 * users bypass the header navigation.
 */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only z-100 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Skip to main content
    </a>
  );
}
