"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { Atmosphere } from "@/components/layout/atmosphere";

import { WebglBoundary } from "./webgl-boundary";

// Three.js loads only after hydration — never in the critical path.
const WorldCanvas = dynamic(() => import("./world-canvas"), {
  ssr: false,
  loading: () => <Atmosphere />,
});

/**
 * Progressive-enhancement switch for the site backdrop:
 *
 *  1. Server render / first paint / JS disabled → CSS Atmosphere.
 *  2. WebGL unavailable                         → CSS Atmosphere, permanently.
 *  3. WebGL available                           → the persistent 3D world,
 *     wrapped in an error boundary that reverts to the Atmosphere if the GPU
 *     layer throws (mobile GPU / Safari safety net).
 *
 * Reduced-motion users keep the world — the camera simply jumps instead of
 * flying (handled inside the scene), per the instant-camera contract.
 */
export function EnvironmentLayer() {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);

  useEffect(() => {
    // First-load smoothness: three.js (~hundreds of KB) must never compete
    // with hydration and first interaction. Detection + mount are deferred to
    // the browser's idle time (capped at 1.5s so it always happens); Safari
    // lacks requestIdleCallback, so it falls back to a short timeout. The CSS
    // atmosphere covers the gap seamlessly — same palette, same grid.
    const detect = () => {
      try {
        const probe = document.createElement("canvas");
        setWebglSupported(
          Boolean(probe.getContext("webgl2") ?? probe.getContext("webgl")),
        );
      } catch {
        setWebglSupported(false);
      }
    };

    const w = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    let timer: number | undefined;
    if (typeof w.requestIdleCallback === "function") {
      idleId = w.requestIdleCallback(detect, { timeout: 1500 });
    } else {
      timer = window.setTimeout(detect, 700);
    }
    return () => {
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  if (!webglSupported) return <Atmosphere />;
  return (
    <WebglBoundary fallback={<Atmosphere />}>
      <WorldCanvas />
    </WebglBoundary>
  );
}
