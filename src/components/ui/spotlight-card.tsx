"use client";

import type { ReactNode } from "react";
import { useRef } from "react";

import { cn } from "@/lib/utils";

/**
 * Pointer-reactive lighting wrapper: a soft specular highlight follows the
 * cursor across the wrapped card, as if moving a lamp over a workbench.
 * The overlay is CSS-only and exists exclusively on hover-capable, fine
 * pointers (see `.spotlight` in globals.css) — touch devices and
 * reduced-motion users get the plain card.
 */
export function SpotlightCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      onPointerMove={(event) => {
        const node = ref.current;
        if (!node || event.pointerType !== "mouse") return;
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
        node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
      }}
      className={cn("spotlight relative h-full", className)}
    >
      {children}
    </div>
  );
}
