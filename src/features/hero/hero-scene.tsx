"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group } from "three";

const ACCENT = "#31c4ae";
const LINE = "#a9b0b8";
const POINT_COUNT = 220;

/** Deterministic golden-spiral distribution — stable between renders. */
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

function Assembly() {
  const group = useRef<Group>(null);
  const points = useMemo(() => spherePoints(POINT_COUNT, 2.6), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    // Slow, damped drift — instrumentation, not spectacle.
    g.rotation.y += delta * 0.12;
    g.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.5} />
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
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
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
  );
}

/**
 * Minimal wireframe assembly. Basic materials only (no lights, no shadows),
 * clamped DPR and a pausable frameloop keep the GPU cost negligible.
 */
export default function HeroScene({ paused }: { paused: boolean }) {
  return (
    <div className="h-full w-full animate-fade-in">
      <Canvas
        frameloop={paused ? "never" : "always"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <Assembly />
      </Canvas>
    </div>
  );
}
