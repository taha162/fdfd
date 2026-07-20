"use client";

import {
  Environment,
  Lightformer,
  PerformanceMonitor,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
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
 * Anti-aliasing is on everywhere so silhouettes stay crisp (no jaggies), but
 * the heavy pipeline is still reserved for capable desktops: post-processing
 * (bloom's half-float targets are the most common source of Safari/iOS WebGL
 * failures) runs only there, mobile keeps a lower DPR ceiling and the safer
 * "default" power preference, and a PerformanceMonitor ratchets the DPR down if
 * a device can't sustain the frame-rate — so browsing stays smooth.
 */
export default function WorldCanvas() {
  const reducedMotion = useReducedMotion();
  const { touch, lowPower } = useMemo(() => detectDevice(), []);

  const constrained = touch || lowPower;
  const maxDpr = touch ? 1.6 : lowPower ? 1.25 : 1.75;
  const [dprMax, setDprMax] = useState(maxDpr);

  // Mirror the hero to the side opposite the copy, reacting to live language
  // switches (the switcher flips <html dir> without a full reload).
  const [rtl, setRtl] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-world", "on");
    return () => document.documentElement.removeAttribute("data-world");
  }, []);

  useEffect(() => {
    const read = () => setRtl(document.documentElement.dir === "rtl");
    // Defer the first read out of the effect commit (matches the header's
    // scroll-state pattern) so it isn't a synchronous set-state-in-effect.
    const frame = requestAnimationFrame(read);
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir"],
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const effects = !constrained && !reducedMotion;

  return (
    // Fades in over the CSS atmosphere so the world arrives, never pops.
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 animate-fade-in [animation-duration:1.2s]"
    >
      <Canvas
        dpr={[1, dprMax]}
        camera={{ fov: 50, position: [0, 0, 8] }}
        gl={{
          antialias: true,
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
        {/* Under sustained strain, drop the DPR ceiling toward native (never
            below 1) and settle there — trading a little sharpness for a steady
            frame-rate rather than stutter. */}
        <PerformanceMonitor
          flipflops={3}
          onDecline={() =>
            setDprMax((d) => Math.max(1, Number((d - 0.2).toFixed(2))))
          }
          onFallback={() => setDprMax(1)}
        />

        <WorldScene
          instant={Boolean(reducedMotion)}
          coarse={constrained}
          rtl={rtl}
        />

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
