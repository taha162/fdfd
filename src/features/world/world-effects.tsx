"use client";

import { Bloom, EffectComposer } from "@react-three/postprocessing";

/**
 * Post-processing chain, dynamically imported so `postprocessing` never lands
 * in the initial bundle and only loads on capable devices.
 *
 * Bloom only — it composites correctly over the transparent canvas and gives
 * the emissive cores (energy core, IC traces, joint LEDs) a real glow.
 * Screen-space AO is deliberately excluded: it needs opaque depth and fights
 * the alpha composite over the DOM behind it.
 */
export default function WorldEffects() {
  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom
        mipmapBlur
        intensity={0.9}
        luminanceThreshold={0.55}
        luminanceSmoothing={0.2}
        radius={0.7}
      />
    </EffectComposer>
  );
}
