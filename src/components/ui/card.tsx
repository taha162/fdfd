import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/**
 * Matte surface panel — the base building block for grouped content.
 * Interactive cards (project tiles, admin rows) add their own hover states.
 */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-xl border border-line bg-surface/80", className)}
      {...props}
    />
  );
}
