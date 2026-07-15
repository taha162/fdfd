"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Group, Mesh } from "three";

const BG = "#0b0c0e";
const LINE = "#a9b0b8";
const ACCENT = "#31c4ae";

/** Total camera descent in world units — the length of the journey. */
const DEPTH = 26;

/** Deterministic golden-spiral distribution on a sphere. */
function spherePoints(count: number, radius: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (1 + Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const inclination = Math.acos(1 - (2 * (i + 0.5)) / count);
    const azimuth = golden * i;
    positions[i * 3] = radius * Math.sin(inclination) * Math.cos(azimuth);
    positions[i * 3 + 1] = radius * Math.sin(inclination) * Math.sin(azimuth);
    positions[i * 3 + 2] = radius * Math.cos(inclination);
  }
  return positions;
}

/** Deterministic scatter volume between two depths (no Math.random — stable). */
function scatterPoints(
  count: number,
  spread: number,
  yTop: number,
  yBottom: number,
): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const a = i * 12.9898;
    const b = i * 78.233;
    const h1 = Math.abs(Math.sin(a) * 43758.5453) % 1;
    const h2 = Math.abs(Math.sin(b) * 43758.5453) % 1;
    const h3 = Math.abs(Math.sin(a + b) * 43758.5453) % 1;
    positions[i * 3] = (h1 - 0.5) * spread * 2;
    positions[i * 3 + 1] = yTop + h2 * (yBottom - yTop);
    positions[i * 3 + 2] = (h3 - 0.5) * spread;
  }
  return positions;
}

/** Scroll progress of the current document, written to a ref (no re-renders). */
function useJourneyRef() {
  const journey = useRef(0);
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      journey.current = max > 0 ? window.scrollY / max : 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return journey;
}

/** Structure tunnel: horizontal rings the camera descends through. */
const RIBS = [
  { y: -5.5, radius: 3.8, opacity: 0.26 },
  { y: -7.2, radius: 3.5, opacity: 0.22 },
  { y: -8.9, radius: 3.2, opacity: 0.18 },
  { y: -10.6, radius: 2.9, opacity: 0.15 },
  { y: -12.3, radius: 2.7, opacity: 0.12 },
];

/** Workshop field: small assemblies drifting past on the way down. */
const MINIS = [
  { position: [-2.4, -14.5, -1.5] as const, scale: 0.5 },
  { position: [2.2, -15.8, -2.5] as const, scale: 0.7 },
  { position: [-1.6, -17.4, -1] as const, scale: 0.4 },
  { position: [2.8, -18.6, -2] as const, scale: 0.55 },
];

type WorldSceneProps = {
  /** Reduced-motion: camera jumps directly to scroll position, nothing idles. */
  instant: boolean;
  /** Low-power device heuristic: fewer particles. */
  coarse: boolean;
};

/**
 * The continuous world. Scroll is camera travel: journey 0 orbits the hero
 * assembly, then the camera descends an S-curve through a ring tunnel, past
 * a field of drifting assemblies and a point constellation, arriving at a
 * beacon horizon at the end of the page. Wireframe and point materials only —
 * no lights, no shadows, no textures; fog does the depth work.
 */
export function WorldScene({ instant, coarse }: WorldSceneProps) {
  const journey = useJourneyRef();
  const assembly = useRef<Group>(null);
  const beacon = useRef<Mesh>(null);

  const heroPoints = useMemo(
    () => spherePoints(coarse ? 120 : 220, 2.6),
    [coarse],
  );
  const fieldPoints = useMemo(
    () => scatterPoints(coarse ? 140 : 300, 7, -13, -25),
    [coarse],
  );

  useFrame((state, delta) => {
    const t = journey.current;

    // Camera: damped flight along a gentle S-curve descent. Instant mode
    // (reduced motion) sets the position directly — no easing, no sway.
    const targetX = Math.sin(t * Math.PI * 1.5) * 2.4;
    const targetY = -t * DEPTH;
    const targetZ = 8 - t * 1.5;
    const sway = instant ? 0 : Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
    const k = instant ? 1 : Math.min(1, delta * 4);

    state.camera.position.x += (targetX + sway - state.camera.position.x) * k;
    state.camera.position.y += (targetY - state.camera.position.y) * k;
    state.camera.position.z += (targetZ - state.camera.position.z) * k;
    state.camera.lookAt(0, targetY - 1.6, 0);

    // Hero assembly parks right-of-center on wide viewports, centers on
    // narrow ones (where the hero column stacks).
    const group = assembly.current;
    if (group) {
      const wide = state.size.width / state.size.height > 1.1;
      const parkX = wide ? 2.4 : 0;
      group.position.x += (parkX - group.position.x) * Math.min(1, delta * 4);
      if (!instant) {
        group.rotation.y += delta * 0.12;
        group.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
      }
    }

    // The end-of-journey beacon breathes very slowly.
    if (beacon.current && !instant) {
      beacon.current.scale.setScalar(
        1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.02,
      );
    }
  });

  return (
    <>
      <fog attach="fog" args={[BG, 7, 26]} />

      {/* Zone 0 — the hero assembly (absorbed from the old hero canvas). */}
      <group ref={assembly} position={[2.4, 0, 0]}>
        <mesh>
          <icosahedronGeometry args={[1.35, 1]} />
          <meshBasicMaterial
            color={ACCENT}
            wireframe
            transparent
            opacity={0.5}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.2, 0, 0]}>
          <torusGeometry args={[2.05, 0.005, 8, 128]} />
          <meshBasicMaterial color={LINE} transparent opacity={0.35} />
        </mesh>
        <mesh rotation={[Math.PI / 3, Math.PI / 5, 0]}>
          <torusGeometry args={[2.45, 0.004, 8, 128]} />
          <meshBasicMaterial color={LINE} transparent opacity={0.22} />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[heroPoints, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color={LINE}
            size={0.02}
            transparent
            opacity={0.5}
            sizeAttenuation
          />
        </points>
      </group>

      {/* Zone 1 — structure tunnel: the camera passes through these rings. */}
      {RIBS.map((rib) => (
        <mesh
          key={rib.y}
          position={[0, rib.y, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[rib.radius, 0.006, 6, 96]} />
          <meshBasicMaterial color={LINE} transparent opacity={rib.opacity} />
        </mesh>
      ))}

      {/* Blueprint wall running the full descent. */}
      <gridHelper
        args={[64, 32, "#20242a", "#15181c"]}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, -13, -6]}
      />

      {/* Zone 2 — workshop field: small assemblies drifting past. */}
      {MINIS.map((mini) => (
        <mesh
          key={mini.position.join(",")}
          position={[...mini.position]}
          scale={mini.scale}
        >
          <icosahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color={LINE} wireframe transparent opacity={0.3} />
        </mesh>
      ))}

      {/* Zone 3 — constellation dust across the lower half of the journey. */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[fieldPoints, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={LINE}
          size={0.018}
          transparent
          opacity={0.4}
          sizeAttenuation
        />
      </points>

      {/* Zone 4 — the beacon horizon at journey's end (the contact zone). */}
      <group position={[0, -DEPTH + 1.4, 0]}>
        <mesh ref={beacon} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.3, 0.008, 8, 128]} />
          <meshBasicMaterial color={ACCENT} transparent opacity={0.4} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.9, 0.006, 8, 96]} />
          <meshBasicMaterial color={ACCENT} transparent opacity={0.25} />
        </mesh>
      </group>
    </>
  );
}
