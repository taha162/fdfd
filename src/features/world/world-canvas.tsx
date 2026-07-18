"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useMemo } from "react";
import { ACESFilmicToneMapping, type WebGLRenderer } from "three";

import { WorldScene } from "./world-scene";

// Post-processing is dynamically imported: the postprocessing bundle loads
// only on capable desktop devices, never in the initial payload and never on
// mobile (see `effects` below).
const WorldEffects = dynamic(() => import("./world-effects"), { ssr: false });

/** Runs once in the browser to classify the device's graphics budget. */
function detectDevice() {
  if (typeof navigator === "undefined" || typeof window === "undefined") {
    return { touch: false, lowPower: false };
  }
  const touch = window.matchMedia("(pointer: coarse)").matches;
  const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4;
  return { touch, lowPower };
}

/**
 * The single persistent WebGL context for the whole public site — a fixed
 * layer behind the DOM. The DOM remains the real content (semantics, SEO,
 * forms); this canvas is the space that content floats in.
 *
 * Mobile / touch and low-power devices get a deliberately lighter pipeline:
 * no post-processing (bloom's half-float targets are the most common source
 * of Safari/iOS WebGL failures), a lower DPR ceiling, a smaller environment
 * map and the safer "default" power preference. Combined with the surrounding
 * error boundary, the 3D layer degrades gracefully instead of erroring.
 */
export default function WorldCanvas() {
  const reducedMotion = useReducedMotion();
  const { touch, lowPower } = useMemo(() => detectDevice(), []);

  useEffect(() => {
    document.documentElement.setAttribute("data-world", "on");
    return () => document.documentElement.removeAttribute("data-world");
  }, []);

  const constrained = touch || lowPower;
  const effects = !constrained && !reducedMotion;
  const dpr: [number, number] = touch
    ? [1, 1.6]
    : lowPower
      ? [1, 1.25]
      : [1, 1.75];

  return (
    // Fades in over the CSS atmosphere so the world arrives, never pops.
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 animate-fade-in [animation-duration:1.2s]"
    >
      <Canvas
        dpr={dpr}
        camera={{ fov: 50, position: [0, 0, 8] }}
        gl={{
          antialias: !constrained,
          alpha: true,
          powerPreference: touch ? "default" : "high-performance",
          // Never abort on a "major performance caveat" — a slow context still
          // beats a hard failure; the boundary handles a genuine init error.
          failIfMajorPerformanceCaveat: false,
        }}
        onCreated={({ gl }: { gl: WebGLRenderer }) => {
          gl.toneMapping = ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          // Keep the context restorable after the OS reclaims the GPU
          // (common when backgrounding tabs on mobile Safari).
          gl.domElement.addEventListener(
            "webglcontextlost",
            (event) => event.preventDefault(),
            false,
          );
        }}
      >
        <WorldScene instant={Boolean(reducedMotion)} coarse={constrained} />

        {/* Self-contained reflection environment — no external HDRI file. */}
        <Environment resolution={constrained ? 64 : 128} frames={1}>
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
            color="#9d7bff"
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
