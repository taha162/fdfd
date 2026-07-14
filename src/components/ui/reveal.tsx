"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger offset in seconds for grouped items. */
  delay?: number;
  className?: string;
};

/**
 * Entrance reveal for below-the-fold content: a short rise-and-fade that
 * communicates "this section has loaded" and nothing more. Runs once,
 * disabled entirely under prefers-reduced-motion.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.55, ease: [0.2, 0.6, 0.2, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
