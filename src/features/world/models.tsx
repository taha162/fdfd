"use client";

import { Detailed } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";

import { makeGearGeometry } from "./gear-geometry";

// Palette — mirrors the site tokens so the world stays on-brand.
const STEEL = "#9aa2ab";
const DARK = "#14171b";
const ACCENT = "#8b5cf6";
const ACCENT_DIM = "#4c2d8f";

/** Shared PBR knobs for brushed-metal surfaces. */
const METAL = { metalness: 0.9, roughness: 0.34 } as const;
const CASING = { metalness: 0.6, roughness: 0.55 } as const;

type ModelProps = {
  /** When false, the model holds still (reduced motion). */
  animate: boolean;
  /** Low-power heuristic: drop mesh/particle detail on weak GPUs. */
  coarse?: boolean;
};

/* ─────────────────────────────────────────────────────────────────────────────
   MECHATRONICS · the hero — a "cognition core": a glowing translucent orb held
   in three precision gyro rings, wrapped by a fine geodesic neural net, with
   data nodes tracing tilted orbits inside a soft particle halo. Engineering
   (rings) + intelligence (core) + AI (net + orbits), all smooth curvature.
   ───────────────────────────────────────────────────────────────────────────── */

/** Deterministic points scattered on a spherical shell (stable across renders). */
function haloPoints(count: number, radius: number): Float32Array {
  const p = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const h1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    const h2 = Math.abs(Math.sin(i * 78.233) * 43758.5453) % 1;
    const h3 = Math.abs(Math.sin(i * 37.719) * 43758.5453) % 1;
    const theta = h1 * Math.PI * 2;
    const phi = Math.acos(2 * h2 - 1);
    const r = radius * (0.82 + h3 * 0.18);
    p[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
    p[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * r;
    p[i * 3 + 2] = Math.cos(phi) * r;
  }
  return p;
}

type OrbitDef = {
  r: number;
  tilt: [number, number, number];
  speed: number;
  phase: number;
};

export function HeroReactor({ animate, coarse = false }: ModelProps) {
  const root = useRef<Group>(null);
  const ringA = useRef<Mesh>(null);
  const ringB = useRef<Mesh>(null);
  const ringC = useRef<Mesh>(null);
  const net = useRef<Mesh>(null);
  const shell = useRef<Mesh>(null);
  const heart = useRef<Mesh>(null);
  const nodeRefs = useRef<(Mesh | null)[]>([]);

  // Fine geodesic net: a high-subdivision icosphere read as smooth curvature,
  // trimmed a level on weak GPUs.
  const netDetail = coarse ? 2 : 3;

  const orbits = useMemo<OrbitDef[]>(
    () => [
      { r: 2.35, tilt: [Math.PI / 3, 0.3, 0], speed: 0.7, phase: 0 },
      { r: 2.35, tilt: [-Math.PI / 3.1, -0.5, 0.4], speed: -0.55, phase: 2.1 },
      { r: 2.05, tilt: [Math.PI / 2.3, 0.9, 0.2], speed: 0.9, phase: 4 },
    ],
    [],
  );

  const halo = useMemo(() => haloPoints(coarse ? 90 : 190, 2.6), [coarse]);

  useFrame((state, delta) => {
    if (!animate) return;
    const t = state.clock.elapsedTime;

    // Three precision rings drift on independent axes.
    if (ringA.current) ringA.current.rotation.z += delta * 0.28;
    if (ringB.current) ringB.current.rotation.x -= delta * 0.34;
    if (ringC.current) ringC.current.rotation.y += delta * 0.44;

    // Neural net turns slowly against the rings.
    if (net.current) {
      net.current.rotation.y -= delta * 0.16;
      net.current.rotation.x += delta * 0.06;
    }
    if (shell.current) shell.current.rotation.y += delta * 0.1;

    // The core breathes.
    if (heart.current)
      heart.current.scale.setScalar(1 + Math.sin(t * 1.6) * 0.06);

    // Data nodes trace their tilted orbits.
    for (let i = 0; i < orbits.length; i++) {
      const m = nodeRefs.current[i];
      if (!m) continue;
      const a = t * orbits[i].speed + orbits[i].phase;
      m.position.set(Math.cos(a) * orbits[i].r, Math.sin(a) * orbits[i].r, 0);
    }

    // Gentle whole-body precession — alive, never restless.
    if (root.current) {
      root.current.rotation.x = Math.sin(t * 0.12) * 0.1;
      root.current.rotation.y = Math.sin(t * 0.09) * 0.09;
    }
  });

  return (
    <group ref={root}>
      {/* Three gyro rings — smooth, high-segment tori with a machined sheen. */}
      <mesh ref={ringA} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[1.62, 0.02, 24, 256]} />
        <meshPhysicalMaterial
          color={STEEL}
          metalness={0.95}
          roughness={0.24}
          clearcoat={0.6}
        />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 3, 0.9, 0.3]}>
        <torusGeometry args={[1.33, 0.018, 24, 220]} />
        <meshPhysicalMaterial
          color="#7f868f"
          metalness={0.95}
          roughness={0.24}
          clearcoat={0.6}
        />
      </mesh>
      <mesh ref={ringC} rotation={[0.4, Math.PI / 3, 0.6]}>
        <torusGeometry args={[1.05, 0.016, 20, 200]} />
        <meshStandardMaterial
          color={ACCENT}
          emissive={ACCENT}
          emissiveIntensity={0.7}
          metalness={0.4}
          roughness={0.3}
          toneMapped={false}
        />
      </mesh>

      {/* Geodesic neural net enclosing the core (AI). */}
      <mesh ref={net}>
        <icosahedronGeometry args={[0.98, netDetail]} />
        <meshBasicMaterial
          color={ACCENT}
          wireframe
          transparent
          opacity={0.16}
        />
      </mesh>

      {/* Glass shell + glowing heart — the intelligence core. */}
      <mesh ref={shell}>
        <sphereGeometry args={[0.8, 64, 64]} />
        <meshPhysicalMaterial
          color="#b9a8ff"
          transparent
          opacity={0.14}
          roughness={0.08}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
      <mesh ref={heart}>
        <sphereGeometry args={[0.5, 48, 48]} />
        <meshStandardMaterial
          color={ACCENT}
          emissive={ACCENT}
          emissiveIntensity={2.4}
          metalness={0.2}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>

      {/* Data nodes on tilted orbits, each on a whisper-thin guide ring. */}
      {orbits.map((d, i) => (
        <group key={d.phase} rotation={d.tilt}>
          <mesh>
            <torusGeometry args={[d.r, 0.004, 8, 160]} />
            <meshBasicMaterial color={STEEL} transparent opacity={0.12} />
          </mesh>
          <mesh
            ref={(node) => {
              nodeRefs.current[i] = node;
            }}
          >
            <sphereGeometry args={[0.06, 20, 20]} />
            <meshStandardMaterial
              color={ACCENT}
              emissive={ACCENT}
              emissiveIntensity={2}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      {/* Soft particle halo for depth. */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[halo, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={ACCENT}
          size={0.018}
          transparent
          opacity={0.5}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   ENGINEERING · meshing gear train. Two gears turn against each other at the
   correct ratio; LOD drops tooth count at distance.
   ───────────────────────────────────────────────────────────────────────────── */
function Gear({
  teeth,
  radius,
  color = STEEL,
  spinRef,
}: {
  teeth: number;
  radius: number;
  color?: string;
  spinRef: React.RefObject<Mesh | null>;
}) {
  const hi = useMemo(
    () => makeGearGeometry(teeth, radius, 0.22, radius * 0.28),
    [teeth, radius],
  );
  const lo = useMemo(
    () =>
      makeGearGeometry(
        Math.max(6, Math.round(teeth / 2)),
        radius,
        0.22,
        radius * 0.28,
      ),
    [teeth, radius],
  );
  return (
    <Detailed distances={[0, 14]}>
      <mesh ref={spinRef} geometry={hi} castShadow>
        <meshStandardMaterial color={color} {...METAL} />
      </mesh>
      <mesh geometry={lo}>
        <meshStandardMaterial color={color} {...METAL} />
      </mesh>
    </Detailed>
  );
}

export function GearTrain({ animate }: ModelProps) {
  const big = useRef<Mesh>(null);
  const small = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!animate) return;
    // Meshing: 24-tooth drives 14-tooth, opposite sense, inverse ratio.
    if (big.current) big.current.rotation.z += delta * 0.5;
    if (small.current) small.current.rotation.z -= delta * 0.5 * (24 / 14);
  });

  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <group position={[-0.7, 0, 0]}>
        <Gear teeth={24} radius={1.15} spinRef={big} />
      </group>
      <group position={[0.92, 0, 0.02]}>
        <Gear teeth={14} radius={0.7} color="#7f868f" spinRef={small} />
      </group>
    </group>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   ROBOTICS · six-axis industrial arm running a slow, deliberate work cycle.
   ───────────────────────────────────────────────────────────────────────────── */
export function RoboticArm({ animate }: ModelProps) {
  const shoulder = useRef<Group>(null);
  const elbow = useRef<Group>(null);
  const wrist = useRef<Group>(null);

  useFrame((state) => {
    if (!animate) return;
    const t = state.clock.elapsedTime;
    if (shoulder.current)
      shoulder.current.rotation.z = Math.sin(t * 0.4) * 0.35;
    if (elbow.current) elbow.current.rotation.z = Math.sin(t * 0.4 + 1.1) * 0.5;
    if (wrist.current) wrist.current.rotation.z = Math.sin(t * 0.55 + 2) * 0.4;
  });

  const joint = (
    <mesh castShadow>
      <sphereGeometry args={[0.2, 20, 20]} />
      <meshStandardMaterial
        color={ACCENT}
        metalness={0.5}
        roughness={0.3}
        emissive={ACCENT_DIM}
        emissiveIntensity={0.4}
      />
    </mesh>
  );

  return (
    <group>
      {/* Base */}
      <mesh position={[0, -1.55, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.75, 0.4, 28]} />
        <meshStandardMaterial color={DARK} {...CASING} />
      </mesh>
      <mesh position={[0, -1.25, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.45, 0.3, 24]} />
        <meshStandardMaterial color={STEEL} {...METAL} />
      </mesh>

      <group ref={shoulder} position={[0, -1.05, 0]}>
        {joint}
        <mesh position={[0, 0.85, 0]} castShadow>
          <boxGeometry args={[0.28, 1.7, 0.28]} />
          <meshStandardMaterial color="#767d86" {...METAL} />
        </mesh>
        <group ref={elbow} position={[0, 1.7, 0]}>
          {joint}
          <mesh position={[0, 0.65, 0]} castShadow>
            <boxGeometry args={[0.22, 1.3, 0.22]} />
            <meshStandardMaterial color="#767d86" {...METAL} />
          </mesh>
          <group ref={wrist} position={[0, 1.3, 0]}>
            <mesh castShadow>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshStandardMaterial
                color={ACCENT}
                metalness={0.5}
                roughness={0.3}
                emissive={ACCENT_DIM}
                emissiveIntensity={0.4}
              />
            </mesh>
            {/* Gripper */}
            <mesh position={[-0.1, 0.28, 0]} rotation={[0, 0, 0.3]} castShadow>
              <boxGeometry args={[0.05, 0.4, 0.12]} />
              <meshStandardMaterial color={STEEL} {...METAL} />
            </mesh>
            <mesh position={[0.1, 0.28, 0]} rotation={[0, 0, -0.3]} castShadow>
              <boxGeometry args={[0.05, 0.4, 0.12]} />
              <meshStandardMaterial color={STEEL} {...METAL} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   DRONES · quadcopter holding a hover; four rotor discs spin, alternating sense.
   ───────────────────────────────────────────────────────────────────────────── */
const ROTORS = [
  [-1, 0.12, -1],
  [1, 0.12, -1],
  [-1, 0.12, 1],
  [1, 0.12, 1],
] as const;

export function Drone({ animate }: ModelProps) {
  const body = useRef<Group>(null);
  const blades = useRef<(Mesh | null)[]>([]);

  useFrame((state, delta) => {
    if (!animate) return;
    blades.current.forEach((blade, i) => {
      if (blade) blade.rotation.y += delta * (i % 2 === 0 ? 22 : -22);
    });
    if (body.current) {
      body.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.12;
      body.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8) * 0.05;
    }
  });

  return (
    <group ref={body}>
      {/* Hull */}
      <mesh castShadow>
        <boxGeometry args={[0.6, 0.18, 0.9]} />
        <meshStandardMaterial color={DARK} {...CASING} />
      </mesh>
      <mesh position={[0, 0.12, 0.2]} castShadow>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial
          color={ACCENT}
          emissive={ACCENT}
          emissiveIntensity={0.6}
          metalness={0.4}
          roughness={0.2}
        />
      </mesh>
      {/* Arms */}
      {[Math.PI / 4, -Math.PI / 4].map((r) => (
        <mesh key={r} rotation={[0, r, 0]} castShadow>
          <boxGeometry args={[2.7, 0.05, 0.08]} />
          <meshStandardMaterial color="#767d86" {...METAL} />
        </mesh>
      ))}
      {ROTORS.map(([x, y, z], i) => (
        <group key={`${x},${z}`} position={[x, y, z]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.12, 0.12, 0.14, 16]} />
            <meshStandardMaterial color={STEEL} {...METAL} />
          </mesh>
          <mesh
            ref={(node) => {
              blades.current[i] = node;
            }}
            position={[0, 0.1, 0]}
          >
            <boxGeometry args={[0.9, 0.015, 0.09]} />
            <meshStandardMaterial
              color={ACCENT}
              transparent
              opacity={0.75}
              metalness={0.3}
              roughness={0.4}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   ENGINEERING/AI · printed circuit board — traces, SMD parts and a labelled IC.
   ───────────────────────────────────────────────────────────────────────────── */
export function CircuitBoard({ animate }: ModelProps) {
  const group = useRef<Group>(null);
  const traceMat = useRef<import("three").MeshStandardMaterial>(null);

  const components = useMemo(
    () => [
      { pos: [-0.7, 0.09, -0.5], size: [0.5, 0.14, 0.5], color: DARK },
      { pos: [0.6, 0.07, 0.4], size: [0.7, 0.1, 0.35], color: "#20242a" },
      { pos: [0.3, 0.06, -0.7], size: [0.18, 0.08, 0.36], color: "#20242a" },
      { pos: [-0.6, 0.06, 0.6], size: [0.16, 0.08, 0.16], color: "#20242a" },
    ],
    [],
  );

  useFrame((state, delta) => {
    if (!animate) return;
    if (group.current) group.current.rotation.y += delta * 0.18;
    if (traceMat.current) {
      traceMat.current.emissiveIntensity =
        0.5 + Math.sin(state.clock.elapsedTime * 1.4) * 0.35;
    }
  });

  return (
    <group ref={group} rotation={[Math.PI * 0.12, 0, 0]}>
      {/* Substrate */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.4, 0.08, 1.8]} />
        <meshStandardMaterial color="#0e3b34" metalness={0.3} roughness={0.6} />
      </mesh>
      {/* Traces — thin emissive strips just above the board. */}
      {[-0.6, -0.2, 0.2, 0.6].map((z) => (
        <mesh key={z} position={[0, 0.05, z]}>
          <boxGeometry args={[2, 0.01, 0.03]} />
          <meshStandardMaterial
            ref={z === -0.6 ? traceMat : undefined}
            color={ACCENT}
            emissive={ACCENT}
            emissiveIntensity={0.6}
            metalness={0.2}
            roughness={0.3}
          />
        </mesh>
      ))}
      {components.map((c) => (
        <mesh
          key={c.pos.join(",")}
          position={c.pos as [number, number, number]}
          castShadow
        >
          <boxGeometry args={c.size as [number, number, number]} />
          <meshStandardMaterial
            color={c.color}
            metalness={0.5}
            roughness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   AI / ENERGY CORE · the bloom anchor at journey's end — an emissive core inside
   orbiting rings.
   ───────────────────────────────────────────────────────────────────────────── */
export function EnergyCore({ animate, coarse = false }: ModelProps) {
  const core = useRef<Mesh>(null);
  const glow = useRef<Mesh>(null);
  const ringA = useRef<Mesh>(null);
  const ringB = useRef<Mesh>(null);
  const ringC = useRef<Mesh>(null);

  const halo = useMemo(() => haloPoints(coarse ? 120 : 240, 1.9), [coarse]);

  useFrame((state, delta) => {
    if (!animate) return;
    const t = state.clock.elapsedTime;
    const pulse = 1 + Math.sin(t * 1.6) * 0.07;
    if (core.current) {
      core.current.scale.setScalar(pulse);
      core.current.rotation.y += delta * 0.3;
    }
    if (glow.current)
      glow.current.scale.setScalar(1.25 + Math.sin(t * 1.6) * 0.09);
    if (ringA.current) ringA.current.rotation.z += delta * 0.5;
    if (ringB.current) ringB.current.rotation.x -= delta * 0.42;
    if (ringC.current) ringC.current.rotation.y += delta * 0.32;
  });

  return (
    <group>
      {/* Soft halo shell so the bloom reads as radiance, not a hard sphere. */}
      <mesh ref={glow}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.08} />
      </mesh>
      {/* Smooth radiant core — the journey's culmination. */}
      <mesh ref={core}>
        <sphereGeometry args={[0.62, 64, 64]} />
        <meshStandardMaterial
          color={ACCENT}
          emissive={ACCENT}
          emissiveIntensity={2.6}
          metalness={0.25}
          roughness={0.18}
          toneMapped={false}
        />
      </mesh>
      {/* Three smooth orbital rings. */}
      <mesh ref={ringA} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.25, 0.014, 20, 240]} />
        <meshStandardMaterial
          color={ACCENT}
          emissive={ACCENT}
          emissiveIntensity={1.1}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={ringB} rotation={[0.5, Math.PI / 3, 0.4]}>
        <torusGeometry args={[1.6, 0.012, 20, 240]} />
        <meshPhysicalMaterial
          color={STEEL}
          metalness={0.9}
          roughness={0.28}
          clearcoat={0.5}
        />
      </mesh>
      <mesh ref={ringC} rotation={[Math.PI / 2.6, 0.9, 0]}>
        <torusGeometry args={[1.95, 0.01, 18, 220]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.35} />
      </mesh>
      {/* Orbiting light dust. */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[halo, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={ACCENT}
          size={0.02}
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
