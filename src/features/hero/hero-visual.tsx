"use client";

import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import dynamic from "next/dynamic";
import { useRef } from "react";

import { HeroFallback } from "./hero-fallback";

// Three.js loads only after hydration, never blocking LCP (the hero heading).
const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => <HeroFallback />,
});

/**
 * Decorative system visual for the hero. As the visitor scrolls on, the
 * assembly recedes — sinking, shrinking and dimming like a camera pulling
 * away — which stitches the hero into the next section instead of ending it
 * at a hard edge. Reduced-motion users get the static schematic; the scene
 * pauses whenever it leaves the viewport.
 */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(ref, { amount: 0.15 });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-sm select-none sm:max-w-md lg:max-w-none"
    >
      {reducedMotion ? (
        <HeroFallback />
      ) : (
        <motion.div style={{ y, scale, opacity }} className="h-full w-full">
          <HeroScene paused={!inView} />
        </motion.div>
      )}
    </div>
  );
}
