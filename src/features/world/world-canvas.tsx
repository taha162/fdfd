"use client";

import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useEffect, useMemo } from "react";

import { WorldScene } from "./world-scene";

/**
 * The single persistent WebGL context for the whole public site — a fixed
 * layer behind the DOM. The DOM remains the real content (semantics, SEO,
 * forms); this canvas is the space that content floats in.
 *
 * While mounted it stamps `data-world="on"` on <html>, which hides the
 * static `.world-fallback` schematics that no-JS / no-WebGL visitors see.
 */
export default function WorldCanvas() {
  const reducedMotion = useReducedMotion();

  // Low-power heuristic: fewer particles, lower DPR ceiling.
  const coarse = useMemo(
    () =>
      typeof navigator !== "undefined" &&
      (navigator.hardwareConcurrency ?? 8) <= 4,
    [],
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-world", "on");
    return () => document.documentElement.removeAttribute("data-world");
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        dpr={coarse ? [1, 1.25] : [1, 1.75]}
        camera={{ fov: 50, position: [0, 0, 8] }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <WorldScene instant={Boolean(reducedMotion)} coarse={coarse} />
      </Canvas>
    </div>
  );
}
