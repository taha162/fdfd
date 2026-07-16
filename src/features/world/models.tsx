"use client";

import { Detailed } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";

import { makeGearGeometry } from "./gear-geometry";

// Palette — mirrors the site tokens so the world stays on-brand.
const STEEL = "#9aa2ab";
const DARK = "#14171b";
const ACCENT = "#31c4ae";
const ACCENT_DIM = "#1f7d70";

/** Shared PBR knobs for brushed-metal surfaces. */
const METAL = { metalness: 0.9, roughness: 0.34 } as const;
const CASING = { metalness: 0.6, roughness: 0.55 } as const;

type ModelProps = {
  /** When false, the model holds still (reduced motion). */
  animate: boolean;
};

/* ─────────────────────────────────────────────────────────────────────────────
   MECHATRONICS · precision gyroscope — three counter-rotating gimbals around a
   machined core. The signature hero object.
   ───────────────────────────────────────────────────────────────────────────── */
export function Gyroscope({ animate }: ModelProps) {
  const outer = useRef<Group>(null);
  const mid = useRef<Group>(null);
  const inner = useRef<Group>(null);
  const core = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!animate) return;
    if (outer.current) outer.current.rotation.z += delta * 0.25;
    if (mid.current) mid.current.rotation.x += delta * -0.4;
    if (inner.current) inner.current.rotation.y += delta * 0.55;
    if (core.current) core.current.rotation.y += delta * 0.7;
  });

  return (
    <group>
      <group ref={outer}>
        <mesh castShadow>
          <torusGeometry args={[1.7, 0.06, 16, 96]} />
          <meshStandardMaterial color={STEEL} {...METAL} />
        </mesh>
        <group ref={mid} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <torusGeometry args={[1.4, 0.055, 16, 96]} />
            <meshStandardMaterial color={STEEL} {...METAL} />
          </mesh>
          <group ref={inner} rotation={[0, 0, Math.PI / 2]}>
            <mesh castShadow>
              <torusGeometry args={[1.1, 0.05, 16, 96]} />
              <meshStandardMaterial color={STEEL} {...METAL} />
            </mesh>
            <mesh ref={core} castShadow>
              <icosahedronGeometry args={[0.62, 0]} />
              <meshStandardMaterial
                color={DARK}
                metalness={0.7}
                roughness={0.25}
                emissive={ACCENT}
                emissiveIntensity={0.55}
              />
            </mesh>
          </group>
        </group>
      </group>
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
export function EnergyCore({ animate }: ModelProps) {
  const core = useRef<Mesh>(null);
  const ringA = useRef<Mesh>(null);
  const ringB = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!animate) return;
    const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.6) * 0.06;
    if (core.current) {
      core.current.scale.setScalar(pulse);
      core.current.rotation.y += delta * 0.4;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.6;
    if (ringB.current) ringB.current.rotation.x += delta * -0.5;
  });

  return (
    <group>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial
          color={ACCENT}
          emissive={ACCENT}
          emissiveIntensity={2.4}
          metalness={0.3}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={ringA} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.3, 0.02, 12, 96]} />
        <meshStandardMaterial
          color={ACCENT}
          emissive={ACCENT}
          emissiveIntensity={1}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={ringB} rotation={[0, Math.PI / 3, Math.PI / 4]}>
        <torusGeometry args={[1.7, 0.015, 12, 96]} />
        <meshStandardMaterial color={STEEL} metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}
