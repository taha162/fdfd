"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { Atmosphere } from "@/components/layout/atmosphere";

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
 *  3. WebGL available                           → the persistent 3D world.
 *
 * Reduced-motion users keep the world — the camera simply jumps instead of
 * flying (handled inside the scene), per the instant-camera contract.
 */
export function EnvironmentLayer() {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);

  useEffect(() => {
    // Deferred a tick so detection never blocks first paint. setTimeout
    // (not rAF) so background-opened tabs still mount the world — its
    // rAF-driven frameloop stays idle until the tab becomes visible anyway.
    const timer = window.setTimeout(() => {
      try {
        const probe = document.createElement("canvas");
        setWebglSupported(
          Boolean(probe.getContext("webgl2") ?? probe.getContext("webgl")),
        );
      } catch {
        setWebglSupported(false);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  if (!webglSupported) return <Atmosphere />;
  return <WorldCanvas />;
}
