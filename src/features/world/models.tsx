"use client";

import { Detailed } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, LineBasicMaterial, Mesh } from "three";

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
};

/* ─────────────────────────────────────────────────────────────────────────────
   MECHATRONICS · the hero reactor — a machined containment housing, three
   segmented counter-rotating gimbals with visible pivots, a caged faceted
   energy core, and a ring of orbiting nodes. The signature centerpiece.
   ───────────────────────────────────────────────────────────────────────────── */

/** Evenly spaced positions on a circle in the XY plane. */
function ringPositions(
  count: number,
  radius: number,
): [number, number, number][] {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return [Math.cos(a) * radius, Math.sin(a) * radius, 0];
  });
}

export function HeroReactor({ animate }: ModelProps) {
  const root = useRef<Group>(null);
  const housing = useRef<Group>(null);
  const gimbalOuter = useRef<Group>(null);
  const gimbalMid = useRef<Group>(null);
  const gimbalInner = useRef<Group>(null);
  const core = useRef<Mesh>(null);
  const cage = useRef<Mesh>(null);
  const satellites = useRef<Group>(null);
  const webMat = useRef<LineBasicMaterial>(null);
  const electronA = useRef<Mesh>(null);
  const electronB = useRef<Mesh>(null);

  const bolts = useMemo(() => ringPositions(12, 1.98), []);
  const nodes = useMemo(() => ringPositions(8, 2.35), []);

  // Neural halo: each orbit node links to its neighbour and to the node three
  // steps away — a synapse web that spins with the satellites and pulses.
  const webEdges = useMemo(() => {
    const points: number[] = [];
    const count = nodes.length;
    for (let i = 0; i < count; i++) {
      points.push(...nodes[i], ...nodes[(i + 1) % count]);
      points.push(...nodes[i], ...nodes[(i + 3) % count]);
    }
    return new Float32Array(points);
  }, [nodes]);

  useFrame((state, delta) => {
    if (!animate) return;
    const t = state.clock.elapsedTime;
    if (housing.current) housing.current.rotation.z -= delta * 0.06;
    if (gimbalOuter.current) gimbalOuter.current.rotation.z += delta * 0.3;
    if (gimbalMid.current) gimbalMid.current.rotation.x += delta * -0.45;
    if (gimbalInner.current) gimbalInner.current.rotation.y += delta * 0.6;
    if (satellites.current) satellites.current.rotation.z += delta * 0.22;
    if (cage.current) cage.current.rotation.y -= delta * 0.35;
    if (core.current) {
      core.current.rotation.y += delta * 0.7;
      core.current.scale.setScalar(1 + Math.sin(t * 1.8) * 0.05);
    }

    // Gentle precession of the whole nexus — alive, never restless.
    if (root.current) {
      root.current.rotation.x = Math.sin(t * 0.12) * 0.1;
      root.current.rotation.y = Math.sin(t * 0.09) * 0.08;
    }
    // Synapse pulse along the neural halo.
    if (webMat.current) {
      webMat.current.opacity = 0.1 + (Math.sin(t * 1.1) + 1) * 0.06;
    }
    // Electrons tracing their tilted orbits.
    const orbit = t * 0.85;
    if (electronA.current) {
      electronA.current.position.set(
        Math.cos(orbit) * 2.75,
        Math.sin(orbit) * 2.75,
        0,
      );
    }
    if (electronB.current) {
      electronB.current.position.set(
        Math.cos(-orbit * 1.25 + 2) * 2.75,
        Math.sin(-orbit * 1.25 + 2) * 2.75,
        0,
      );
    }
  });

  const pivot = (
    <mesh castShadow>
      <sphereGeometry args={[0.09, 16, 16]} />
      <meshStandardMaterial color={STEEL} {...METAL} />
    </mesh>
  );

  return (
    <group ref={root}>
      {/* Containment housing — a beveled ring studded with bolts. Physical
          clearcoat gives it a machined, anodised sheen. */}
      <group ref={housing}>
        <mesh castShadow>
          <torusGeometry args={[1.95, 0.09, 20, 120]} />
          <meshPhysicalMaterial
            color="#6f7681"
            metalness={0.95}
            roughness={0.28}
            clearcoat={0.6}
            clearcoatRoughness={0.3}
          />
        </mesh>
        {bolts.map(([x, y, z]) => (
          <mesh key={`${x},${y}`} position={[x, y, z]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 0.22, 6]} />
            <meshStandardMaterial
              color={ACCENT}
              emissive={ACCENT_DIM}
              emissiveIntensity={0.4}
              metalness={0.6}
              roughness={0.35}
            />
          </mesh>
        ))}
      </group>

      {/* Neural halo — orbit nodes joined by a pulsing synapse web (AI). */}
      <group ref={satellites}>
        {nodes.map(([x, y, z], i) => (
          <mesh key={`${x},${y}`} position={[x, y, z]} castShadow>
            <octahedronGeometry args={[i % 2 === 0 ? 0.09 : 0.06, 0]} />
            <meshStandardMaterial
              color={ACCENT}
              emissive={ACCENT}
              emissiveIntensity={0.7}
              toneMapped={false}
            />
          </mesh>
        ))}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[webEdges, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            ref={webMat}
            color={ACCENT}
            transparent
            opacity={0.14}
          />
        </lineSegments>
      </group>

      {/* Atomic accents — two electrons tracing tilted orbits. */}
      <group rotation={[Math.PI / 3, 0.4, 0]}>
        <mesh>
          <torusGeometry args={[2.75, 0.005, 8, 96]} />
          <meshBasicMaterial color={STEEL} transparent opacity={0.14} />
        </mesh>
        <mesh ref={electronA}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshStandardMaterial
            color={ACCENT}
            emissive={ACCENT}
            emissiveIntensity={2}
            toneMapped={false}
          />
        </mesh>
      </group>
      <group rotation={[-Math.PI / 3.2, -0.5, 0.3]}>
        <mesh>
          <torusGeometry args={[2.75, 0.005, 8, 96]} />
          <meshBasicMaterial color={STEEL} transparent opacity={0.14} />
        </mesh>
        <mesh ref={electronB}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshStandardMaterial
            color={ACCENT}
            emissive={ACCENT}
            emissiveIntensity={2}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Three segmented gimbals with pivot hardware at their axes. */}
      <group ref={gimbalOuter}>
        <mesh castShadow>
          <torusGeometry args={[1.65, 0.05, 16, 100]} />
          <meshPhysicalMaterial
            color={STEEL}
            metalness={0.92}
            roughness={0.3}
            clearcoat={0.5}
          />
        </mesh>
        <group position={[1.65, 0, 0]}>{pivot}</group>
        <group position={[-1.65, 0, 0]}>{pivot}</group>

        <group ref={gimbalMid} rotation={[Math.PI / 2, 0, 0]}>
          <mesh castShadow>
            <torusGeometry args={[1.35, 0.045, 16, 100]} />
            <meshPhysicalMaterial
              color={STEEL}
              metalness={0.92}
              roughness={0.3}
              clearcoat={0.5}
            />
          </mesh>
          <group position={[1.35, 0, 0]}>{pivot}</group>
          <group position={[-1.35, 0, 0]}>{pivot}</group>

          <group ref={gimbalInner} rotation={[0, 0, Math.PI / 2]}>
            <mesh castShadow>
              <torusGeometry args={[1.05, 0.04, 16, 100]} />
              <meshPhysicalMaterial
                color="#7f868f"
                metalness={0.92}
                roughness={0.28}
                clearcoat={0.5}
              />
            </mesh>

            {/* Faceted energy core inside a slow wireframe cage. */}
            <mesh ref={cage}>
              <icosahedronGeometry args={[0.85, 0]} />
              <meshStandardMaterial
                color={ACCENT}
                wireframe
                transparent
                opacity={0.4}
                emissive={ACCENT}
                emissiveIntensity={0.5}
                toneMapped={false}
              />
            </mesh>
            <mesh ref={core} castShadow>
              <icosahedronGeometry args={[0.6, 1]} />
              <meshStandardMaterial
                color={ACCENT}
                emissive={ACCENT}
                emissiveIntensity={2.2}
                metalness={0.3}
                roughness={0.15}
                toneMapped={false}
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
