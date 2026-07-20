import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/** Compact mono chip for technologies and taxonomy labels. */
export function Badge({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded border border-line bg-surface/60 px-2 py-0.5 font-mono text-xs text-ink-secondary backdrop-blur-sm",
        className,
      )}
      {...props}
    />
  );
}
