"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * The deep-space horizon that sits behind everything — a broad halo of light
 * at the top of the page over a tiled star field.
 *
 * This layer is deliberately independent of WebGL. The Atmosphere only renders
 * when the 3D canvas is absent (the canvas replaces it), so anything placed
 * there would be invisible to most visitors; this sits one level further back
 * (-z-20) and is always present, giving the site a consistent horizon whether
 * the world loads or not.
 *
 * Pure CSS compositing — JavaScript only writes the --journey number at rAF
 * rate so the halo can fade as the visitor descends. Under reduced motion the
 * backdrop renders once, statically.
 */
export function SpaceBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const node = ref.current;
    if (!node) return;

    let frame = 0;
    const write = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      node.style.setProperty(
        "--journey",
        (max > 0 ? window.scrollY / max : 0).toFixed(4),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(write);
    };

    write();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="space-backdrop pointer-events-none fixed inset-0 -z-20"
    >
      <div className="space-stars absolute inset-0" />
      <div className="space-aurora absolute inset-0" />
    </div>
  );
}
