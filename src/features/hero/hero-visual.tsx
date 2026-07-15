import { HeroFallback } from "./hero-fallback";

/**
 * Reserved stage for the hero assembly, which now lives in the site-wide 3D
 * world (src/features/world) — the world parks the assembly in this region
 * of the viewport, so this component only holds the space open.
 *
 * The static schematic inside renders for no-JS and no-WebGL visitors; the
 * world hides it via the `data-world` attribute the moment the canvas mounts.
 */
export function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-sm select-none sm:max-w-md lg:max-w-none"
    >
      <div className="world-fallback h-full w-full">
        <HeroFallback />
      </div>
    </div>
  );
}
