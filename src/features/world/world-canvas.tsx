"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useMemo } from "react";
import { ACESFilmicToneMapping } from "three";

import { WorldScene } from "./world-scene";

// Post-processing is dynamically imported: the postprocessing bundle loads
// only on capable devices, never in the initial payload.
const WorldEffects = dynamic(() => import("./world-effects"), { ssr: false });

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

  // Low-power heuristic: fewer particles, lower DPR ceiling, no bloom.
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

  const effects = !coarse && !reducedMotion;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        dpr={coarse ? [1, 1.25] : [1, 1.75]}
        camera={{ fov: 50, position: [0, 0, 8] }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <WorldScene instant={Boolean(reducedMotion)} coarse={coarse} />

        {/* Self-contained reflection environment — no external HDRI file.
            A handful of rect emitters build the env map on the GPU, giving the
            metal surfaces believable highlights and reflections. */}
        <Environment resolution={coarse ? 64 : 128} frames={1}>
          <Lightformer
            intensity={2}
            position={[4, 4, 6]}
            scale={[6, 6, 1]}
            color="#eef2f6"
          />
          <Lightformer
            intensity={1.1}
            position={[-5, -1, 2]}
            scale={[5, 5, 1]}
            color="#63c8bb"
          />
          <Lightformer
            intensity={0.8}
            position={[0, -6, -6]}
            scale={[8, 8, 1]}
            color="#3a4048"
          />
        </Environment>

        {effects && <WorldEffects />}
      </Canvas>
    </div>
  );
}
