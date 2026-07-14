import { cn } from "@/lib/utils";

/** Loading placeholder that reserves the final layout's space. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse rounded-md bg-surface-2", className)}
    />
  );
}
