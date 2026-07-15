/**
 * Unified motion vocabulary — the single source of truth for how this site
 * moves. Every animated component draws from these values so motion feels
 * like one engineered system rather than a collection of effects.
 *
 * The language: critically damped, precise, brief. Motion communicates state
 * ("this loaded", "you pressed this", "you are here"), never decoration.
 */

/** Primary easing — a critically damped approach, no overshoot. */
export const EASE_PRECISE: [number, number, number, number] = [
  0.2, 0.6, 0.2, 1,
];

/** Durations in seconds, by intent. */
export const DURATIONS = {
  /** Tactile feedback: presses, toggles. */
  tap: 0.15,
  /** State changes: hover, focus, selection. */
  state: 0.25,
  /** Content entrances. */
  enter: 0.55,
  /** Environmental drift (atmosphere, large surfaces). */
  drift: 1.2,
} as const;

/** Entrance travel distance in px — short enough to read as settling. */
export const REVEAL_DISTANCE = 14;

/** Stagger step between sibling entrances, capped so lists never feel slow. */
export function staggerDelay(index: number, cap = 0.24): number {
  return Math.min(index * 0.06, cap);
}

/** Spring for shared-layout indicators (nav underline). */
export const SPRING_INDICATOR = {
  type: "spring" as const,
  stiffness: 380,
  damping: 34,
  mass: 0.7,
};
