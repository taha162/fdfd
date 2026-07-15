"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { DURATIONS, EASE_PRECISE, REVEAL_DISTANCE } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  /** Stagger offset in seconds for grouped items (see staggerDelay). */
  delay?: number;
  className?: string;
};

/**
 * Entrance reveal for below-the-fold content: a short rise-and-fade that
 * communicates "this section has loaded" and nothing more. Runs once,
 * disabled entirely under prefers-reduced-motion. Timing and easing come
 * from the shared motion vocabulary (lib/motion.ts).
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: REVEAL_DISTANCE }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: DURATIONS.enter, ease: EASE_PRECISE, delay }}
    >
      {children}
    </motion.div>
  );
}
