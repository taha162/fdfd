import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/** Page-width wrapper with consistent gutters across breakpoints. */
export function Container({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}
      {...props}
    />
  );
}
