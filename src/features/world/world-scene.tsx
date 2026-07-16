"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Group, LineBasicMaterial, Mesh } from "three";

const BG = "#0b0c0e";
const LINE = "#a9b0b8";
const ACCENT = "#31c4ae";

/** Total camera descent in world units — the length of the journey. */
const DEPTH = 28;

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

/**
 * Neural lattice for the AI station: three layers of nodes with
 * inter-layer connections, as node points + edge line segments.
 */
function neuralLattice() {
  const layers = [5, 7, 5];
  const layerX = [-1.4, 0, 1.4];
  const nodes: number[][] = [];
  const nodePositions: number[] = [];

  layers.forEach((count, layer) => {
    const layerNodes: number[][] = [];
    for (let i = 0; i < count; i++) {
      const spreadY = (i - (count - 1) / 2) * 0.55;
      const z = Math.sin(i * 2.3 + layer) * 0.35;
      const node = [layerX[layer], spreadY, z];
      layerNodes.push(node);
      nodePositions.push(...node);
    }
    nodes.push(...layerNodes.map((n) => n));
  });

  // Edges: each node connects to two nodes of the next layer.
  const edgePositions: number[] = [];
  let offset = 0;
  for (let layer = 0; layer < layers.length - 1; layer++) {
    const from = nodes.slice(offset, offset + layers[layer]);
    const to = nodes.slice(
      offset + layers[layer],
      offset + layers[layer] + layers[layer + 1],
    );
    from.forEach((a, i) => {
      for (let j = 0; j < 2; j++) {
        const b = to[(i + j) % to.length];
        edgePositions.push(...a, ...b);
      }
    });
    offset += layers[layer];
  }

  return {
    nodes: new Float32Array(nodePositions),
    edges: new Float32Array(edgePositions),
  };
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

/** ENGINEERING station: a measured bore of rings the camera passes through. */
const TUNNEL_RINGS = [
  { y: -6, radius: 3.8, opacity: 0.26 },
  { y: -7.5, radius: 3.5, opacity: 0.22 },
  { y: -9, radius: 3.2, opacity: 0.19 },
  { y: -10.5, radius: 3, opacity: 0.16 },
  { y: -12, radius: 2.8, opacity: 0.13 },
  { y: -13.5, radius: 2.7, opacity: 0.11 },
];

const DRONE_ROTORS = [
  [-0.9, 0.1, -0.9],
  [0.9, 0.1, -0.9],
  [-0.9, 0.1, 0.9],
  [0.9, 0.1, 0.9],
] as const;

type WorldSceneProps = {
  /** Reduced-motion: camera jumps directly to scroll position, nothing idles. */
  instant: boolean;
  /** Low-power device heuristic: fewer particles. */
  coarse: boolean;
};

/**
 * One continuous journey through five engineering stations —
 * MECHATRONICS (gyroscopic core) → ENGINEERING (measured tunnel) →
 * ROBOTICS (working manipulator) → DRONES (hovering quadcopter) →
 * AI (neural lattice) → beacon horizon. The camera descends a single
 * C1-smooth sinusoidal path with a damped look target, so there are no
 * cuts — only travel. Wireframe and point materials throughout; fog
 * carries depth.
 */
export function WorldScene({ instant, coarse }: WorldSceneProps) {
  const journey = useJourneyRef();

  const core = useRef<Group>(null);
  const gimbalA = useRef<Mesh>(null);
  const gimbalB = useRef<Mesh>(null);
  const gimbalC = useRef<Mesh>(null);
  const tunnel = useRef<Group>(null);
  const shoulder = useRef<Group>(null);
  const elbow = useRef<Group>(null);
  const wrist = useRef<Group>(null);
  const drone = useRef<Group>(null);
  const rotors = useRef<(Mesh | null)[]>([]);
  const lattice = useRef<Group>(null);
  const latticeEdgeMat = useRef<LineBasicMaterial>(null);
  const beacon = useRef<Mesh>(null);
  const look = useRef({ y: -1.6 });

  const corePoints = useMemo(
    () => spherePoints(coarse ? 110 : 200, 2.7),
    [coarse],
  );
  const dustPoints = useMemo(
    () => scatterPoints(coarse ? 140 : 300, 8, -14, -27),
    [coarse],
  );
  const ai = useMemo(() => neuralLattice(), []);

  useFrame((state, delta) => {
    const t = journey.current;
    const time = state.clock.elapsedTime;

    // ── Camera: one smooth flight, no cuts. Position and look target are
    //    both damped so direction changes are always continuous.
    const targetX = Math.sin(t * Math.PI * 1.25) * 2.2;
    const targetY = -t * DEPTH;
    const targetZ = 8 - Math.sin(t * Math.PI) * 1.4;
    const sway = instant ? 0 : Math.sin(time * 0.22) * 0.1;
    const k = instant ? 1 : Math.min(1, delta * 3.2);

    state.camera.position.x += (targetX + sway - state.camera.position.x) * k;
    state.camera.position.y += (targetY - state.camera.position.y) * k;
    state.camera.position.z += (targetZ - state.camera.position.z) * k;
    look.current.y += (targetY - 1.6 - look.current.y) * k;
    state.camera.lookAt(0, look.current.y, 0);

    // Core parking is layout (follows the hero column), so it applies even
    // under reduced motion — instantly there, damped otherwise.
    const coreGroup = core.current;
    if (coreGroup) {
      const wide = state.size.width / state.size.height > 1.1;
      const parkK = instant ? 1 : Math.min(1, delta * 4);
      coreGroup.position.x += ((wide ? 2.4 : 0) - coreGroup.position.x) * parkK;
    }

    if (instant) return; // nothing idles under reduced motion

    // ── MECHATRONICS core: counter-rotating gimbal rings around a slow core.
    if (coreGroup) coreGroup.rotation.y += delta * 0.1;
    if (gimbalA.current) gimbalA.current.rotation.z += delta * 0.3;
    if (gimbalB.current) gimbalB.current.rotation.x += delta * -0.22;
    if (gimbalC.current) gimbalC.current.rotation.y += delta * 0.16;

    // ── ENGINEERING tunnel: barely-perceptible rotation, like a bore gauge.
    if (tunnel.current) tunnel.current.rotation.y += delta * 0.04;

    // ── ROBOTICS arm: slow, deliberate work cycle.
    if (shoulder.current)
      shoulder.current.rotation.z = Math.sin(time * 0.35) * 0.28;
    if (elbow.current)
      elbow.current.rotation.z = Math.sin(time * 0.35 + 1.1) * 0.4;
    if (wrist.current)
      wrist.current.rotation.z = Math.sin(time * 0.5 + 2) * 0.3;

    // ── DRONE: rotor spin (alternating directions) and hover bob.
    rotors.current.forEach((rotor, index) => {
      if (rotor) rotor.rotation.y += delta * (index % 2 === 0 ? 14 : -14);
    });
    if (drone.current) {
      drone.current.position.y = -18 + Math.sin(time * 1.1) * 0.14;
      drone.current.rotation.z = Math.sin(time * 0.7) * 0.04;
    }

    // ── AI lattice: slow rotation, signal pulse along the edges.
    if (lattice.current) lattice.current.rotation.y += delta * 0.12;
    if (latticeEdgeMat.current) {
      latticeEdgeMat.current.opacity = 0.16 + Math.sin(time * 0.9) * 0.08;
    }

    // ── Beacon breathes.
    if (beacon.current)
      beacon.current.scale.setScalar(1 + Math.sin(time * 0.8) * 0.02);
  });

  return (
    <>
      <fog attach="fog" args={[BG, 7, 30]} />

      {/* ── Station 1 · MECHATRONICS — gyroscopic core with gimbal rings. */}
      <group ref={core} position={[2.4, 0, 0]}>
        <mesh>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshBasicMaterial
            color={ACCENT}
            wireframe
            transparent
            opacity={0.5}
          />
        </mesh>
        <mesh ref={gimbalA} rotation={[Math.PI / 2.2, 0, 0]}>
          <torusGeometry args={[1.7, 0.006, 8, 128]} />
          <meshBasicMaterial color={LINE} transparent opacity={0.4} />
        </mesh>
        <mesh ref={gimbalB} rotation={[0, Math.PI / 2.3, Math.PI / 3]}>
          <torusGeometry args={[2.05, 0.005, 8, 128]} />
          <meshBasicMaterial color={LINE} transparent opacity={0.3} />
        </mesh>
        <mesh ref={gimbalC} rotation={[Math.PI / 3, Math.PI / 5, 0]}>
          <torusGeometry args={[2.45, 0.004, 8, 128]} />
          <meshBasicMaterial color={ACCENT} transparent opacity={0.16} />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[corePoints, 3]}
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

      {/* ── Station 2 · ENGINEERING — measured bore with axial guides. */}
      <group ref={tunnel}>
        {TUNNEL_RINGS.map((ring) => (
          <mesh
            key={ring.y}
            position={[0, ring.y, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <torusGeometry args={[ring.radius, 0.006, 6, 96]} />
            <meshBasicMaterial
              color={LINE}
              transparent
              opacity={ring.opacity}
            />
          </mesh>
        ))}
        {[
          [2.2, 2.2],
          [-2.2, 2.2],
          [2.2, -2.2],
          [-2.2, -2.2],
        ].map(([x, z]) => (
          <mesh key={`${x},${z}`} position={[x, -9.75, z]}>
            <boxGeometry args={[0.015, 8.4, 0.015]} />
            <meshBasicMaterial color={LINE} transparent opacity={0.14} />
          </mesh>
        ))}
      </group>

      {/* Blueprint wall running the full descent. */}
      <gridHelper
        args={[70, 35, "#20242a", "#15181c"]}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, -14, -6.5]}
      />

      {/* ── Station 3 · ROBOTICS — manipulator running a slow work cycle. */}
      <group position={[-2.7, -15.6, -0.8]} rotation={[0, 0.5, 0]}>
        <mesh position={[0, -1.35, 0]}>
          <cylinderGeometry args={[0.45, 0.65, 0.35, 20, 1, true]} />
          <meshBasicMaterial
            color={LINE}
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>
        <group ref={shoulder} position={[0, -1.1, 0]}>
          <mesh>
            <sphereGeometry args={[0.15, 12, 12]} />
            <meshBasicMaterial
              color={ACCENT}
              wireframe
              transparent
              opacity={0.5}
            />
          </mesh>
          <mesh position={[0, 0.7, 0]}>
            <boxGeometry args={[0.1, 1.4, 0.1]} />
            <meshBasicMaterial
              color={LINE}
              wireframe
              transparent
              opacity={0.35}
            />
          </mesh>
          <group ref={elbow} position={[0, 1.4, 0]}>
            <mesh>
              <sphereGeometry args={[0.12, 12, 12]} />
              <meshBasicMaterial
                color={ACCENT}
                wireframe
                transparent
                opacity={0.5}
              />
            </mesh>
            <mesh position={[0, 0.55, 0]}>
              <boxGeometry args={[0.08, 1.1, 0.08]} />
              <meshBasicMaterial
                color={LINE}
                wireframe
                transparent
                opacity={0.35}
              />
            </mesh>
            <group ref={wrist} position={[0, 1.1, 0]}>
              <mesh>
                <sphereGeometry args={[0.09, 10, 10]} />
                <meshBasicMaterial
                  color={ACCENT}
                  wireframe
                  transparent
                  opacity={0.5}
                />
              </mesh>
              <mesh position={[-0.06, 0.16, 0]} rotation={[0, 0, 0.35]}>
                <boxGeometry args={[0.03, 0.28, 0.03]} />
                <meshBasicMaterial color={LINE} transparent opacity={0.45} />
              </mesh>
              <mesh position={[0.06, 0.16, 0]} rotation={[0, 0, -0.35]}>
                <boxGeometry args={[0.03, 0.28, 0.03]} />
                <meshBasicMaterial color={LINE} transparent opacity={0.45} />
              </mesh>
            </group>
          </group>
        </group>
      </group>

      {/* ── Station 4 · DRONES — quadcopter holding a hover. */}
      <group ref={drone} position={[2.6, -18, -1]}>
        <mesh>
          <octahedronGeometry args={[0.26, 0]} />
          <meshBasicMaterial
            color={ACCENT}
            wireframe
            transparent
            opacity={0.55}
          />
        </mesh>
        <mesh rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[2.4, 0.025, 0.025]} />
          <meshBasicMaterial color={LINE} transparent opacity={0.4} />
        </mesh>
        <mesh rotation={[0, -Math.PI / 4, 0]}>
          <boxGeometry args={[2.4, 0.025, 0.025]} />
          <meshBasicMaterial color={LINE} transparent opacity={0.4} />
        </mesh>
        {DRONE_ROTORS.map(([x, y, z], index) => (
          <group key={`${x},${z}`} position={[x, y, z]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.4, 0.008, 6, 40]} />
              <meshBasicMaterial color={LINE} transparent opacity={0.42} />
            </mesh>
            <mesh
              ref={(node) => {
                rotors.current[index] = node;
              }}
            >
              <boxGeometry args={[0.7, 0.012, 0.035]} />
              <meshBasicMaterial color={ACCENT} transparent opacity={0.5} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ── Station 5 · AI — neural lattice with signal pulse. */}
      <group
        ref={lattice}
        position={[-0.6, -22.6, -0.5]}
        rotation={[0, 0.4, 0.08]}
      >
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[ai.nodes, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color={ACCENT}
            size={0.06}
            transparent
            opacity={0.7}
            sizeAttenuation
          />
        </points>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[ai.edges, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            ref={latticeEdgeMat}
            color={LINE}
            transparent
            opacity={0.18}
          />
        </lineSegments>
      </group>

      {/* Constellation dust across the lower half of the journey. */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustPoints, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={LINE}
          size={0.018}
          transparent
          opacity={0.38}
          sizeAttenuation
        />
      </points>

      {/* ── Journey's end — the beacon horizon (contact). */}
      <group position={[0, -DEPTH - 1.6, 0]}>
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
