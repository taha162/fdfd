"use client";

import { useInView, useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useRef } from "react";

import { HeroFallback } from "./hero-fallback";

// Three.js loads only after hydration, never blocking LCP (the hero heading).
const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => <HeroFallback />,
});

/**
 * Decorative system visual for the hero. Reduced-motion users get the static
 * schematic; everyone else gets the 3D scene, paused whenever it scrolls
 * out of view so it never competes with page interaction.
 */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(ref, { amount: 0.15 });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-sm select-none sm:max-w-md lg:max-w-none"
    >
      {reducedMotion ? <HeroFallback /> : <HeroScene paused={!inView} />}
    </div>
  );
}
