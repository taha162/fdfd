"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Hairline position indicator along the top edge — tells the visitor where
 * they are in the journey without a scrollbar glance. Springs slightly so it
 * reads as instrumentation, not a loading bar.
 */
export function ScrollProgress() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 36,
    mass: 0.4,
  });

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-60 h-px origin-left bg-accent/70 rtl:origin-right"
      style={{ scaleX }}
    />
  );
}
