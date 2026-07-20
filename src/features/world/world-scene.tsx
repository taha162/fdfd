"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { gsap } from "gsap";
import { useEffect, useMemo, useRef } from "react";
import { CatmullRomCurve3, Vector3 } from "three";

import {
  CircuitBoard,
  Drone,
  EnergyCore,
  GearTrain,
  HeroReactor,
  RoboticArm,
} from "./models";

const BG = "#0b0c0e";
const LINE = "#a9b0b8";
const ACCENT = "#8b5cf6";

/** Deterministic dust volume between two depths (stable across renders). */
function dustPoints(
  count: number,
  spread: number,
  yTop: number,
  yBottom: number,
): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const h1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    const h2 = Math.abs(Math.sin(i * 78.233) * 43758.5453) % 1;
    const h3 = Math.abs(Math.sin(i * 37.719) * 43758.5453) % 1;
    positions[i * 3] = (h1 - 0.5) * spread * 2;
    positions[i * 3 + 1] = yTop + h2 * (yBottom - yTop);
    positions[i * 3 + 2] = (h3 - 0.5) * spread;
  }
  return positions;
}

/**
 * Station layout — one object per discipline, descending. The camera curve
 * weaves between them; the look-at curve threads their anchors so the lens is
 * always facing the current object.
 */
const STATIONS = [
  { y: 0, wideX: 2.4 }, // gyroscope (hero — parks right on wide viewports)
  { y: -6, wideX: -2.3 }, // gear train
  { y: -11.5, wideX: 2.5 }, // robotic arm
  { y: -16.5, wideX: -2.4 }, // drone
  { y: -21.5, wideX: 2.3 }, // circuit board
  { y: -27, wideX: 0 }, // energy core
] as const;

type WorldSceneProps = {
  /** Reduced-motion: camera jumps directly to scroll position, nothing idles. */
  instant: boolean;
  /** Low-power device heuristic: fewer particles. */
  coarse: boolean;
  /** Text direction — flips the hero to the side opposite the copy. */
  rtl: boolean;
};

/**
 * The continuous world. Scroll drives a single progress value (GSAP-eased, so
 * flicks and wheel steps resolve into fluid travel); that value samples a
 * CatmullRom camera path and a matching look-at path, so the lens glides
 * between stations with no cuts. A damped pointer parallax rides on top.
 */
export function WorldScene({ instant, coarse, rtl }: WorldSceneProps) {
  const { size } = useThree();
  const wide = size.width / size.height > 1.1;

  // Wide layout keeps the copy on one side and the hero object on the other:
  // LTR copy sits left → hero parks right (+X); RTL copy sits right → hero
  // parks left (−X). Lower stations stay centred behind their sections.
  const dirSign = rtl ? -1 : 1;
  const HERO_X = 3 * dirSign; // where the hero object is rendered
  const HERO_LOOK_X = 0.7 * dirSign; // where the camera aims — offsets the object

  // Progress proxy — GSAP eases `value` toward the raw scroll ratio.
  const progress = useRef({ value: 0 });
  const easeTo = useRef<((v: number) => void) | null>(null);
  const parallax = useRef({ x: 0, y: 0 });

  const dust = useMemo(
    () => dustPoints(coarse ? 130 : 280, 8, -14, -28),
    [coarse],
  );

  // Camera path + look-at path. Rebuilt when the layout flips wide/narrow or the
  // text direction changes (the hero mirrors to the opposite side).
  const { camPath, lookPath } = useMemo(() => {
    const anchors = STATIONS.map((s, i) => {
      // The hero aims off-centre so the object lands on its side of the frame;
      // every other station is aimed at dead-centre.
      const x = !wide ? 0 : i === 0 ? HERO_LOOK_X : s.wideX;
      return new Vector3(x, s.y, 0);
    });
    // Camera weaves to the opposite side of each object, pulling back slightly
    // through the middle so stations read against depth.
    const cam = STATIONS.map((s, i) => {
      const heroCamX = -0.8 * dirSign;
      const x = wide
        ? i === 0
          ? heroCamX
          : -s.wideX * 0.35
        : Math.sin(i) * 0.8;
      const z = 7.2 - Math.sin((i / (STATIONS.length - 1)) * Math.PI) * 1.2;
      return new Vector3(x, s.y + 0.4, z);
    });
    return {
      camPath: new CatmullRomCurve3(cam, false, "catmullrom", 0.5),
      lookPath: new CatmullRomCurve3(anchors, false, "catmullrom", 0.5),
    };
  }, [wide, dirSign, HERO_LOOK_X]);

  // Wire scroll → eased progress. gsap.quickTo runs on gsap's ticker and eases
  // the proxy; the render loop only ever reads it (single writer).
  useEffect(() => {
    if (instant) return;
    easeTo.current = gsap.quickTo(progress.current, "value", {
      duration: 0.7,
      ease: "power2.out",
    });
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      easeTo.current?.(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      easeTo.current = null;
    };
  }, [instant]);

  const camPos = useRef(new Vector3());
  const lookPos = useRef(new Vector3());

  useFrame((state, delta) => {
    // Under reduced motion, read scroll directly — no easing, no idle spin.
    if (instant) {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      progress.current.value = max > 0 ? window.scrollY / max : 0;
    }
    const t = Math.min(1, Math.max(0, progress.current.value));

    camPath.getPointAt(t, camPos.current);
    lookPath.getPointAt(t, lookPos.current);

    // Pointer parallax — small, damped, disabled under reduced motion.
    if (!instant) {
      const k = Math.min(1, delta * 3);
      parallax.current.x += (state.pointer.x * 0.5 - parallax.current.x) * k;
      parallax.current.y += (state.pointer.y * 0.3 - parallax.current.y) * k;
    }

    state.camera.position.set(
      camPos.current.x + parallax.current.x,
      camPos.current.y + parallax.current.y,
      camPos.current.z,
    );
    state.camera.lookAt(lookPos.current);
  });

  const animate = !instant;

  return (
    <>
      <fog attach="fog" args={[BG, 6, 30]} />

      {/* ── Lighting rig — a key/fill/rim setup plus a warm accent fill. Depth
             and form come from this, not from shadow maps (there is no ground
             plane on a transparent background layer). */}
      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 8, 6]} intensity={2.1} color="#eef2f6" />
      <directionalLight
        position={[-7, -2, -4]}
        intensity={0.7}
        color="#8fb7c9"
      />
      <pointLight
        position={[0, -27, 3]}
        intensity={22}
        distance={16}
        color={ACCENT}
      />
      <pointLight
        position={[0, 0, 4]}
        intensity={6}
        distance={12}
        color="#cfd6dd"
      />

      {STATIONS.map((station, index) => {
        const props = { animate };
        // Narrow viewports stack text over the scene, so models must never
        // sit behind copy: the hero core parks high and deep (above the
        // heading, dimmed by fog), and the remaining stations recede and
        // shrink so section text always reads over them. Wide viewports push
        // the hero to the side opposite the copy (see HERO_X).
        const isHero = index === 0;
        const position: [number, number, number] = wide
          ? [isHero ? HERO_X : station.wideX, station.y, 0]
          : isHero
            ? [0, station.y + 2.15, -2.3]
            : [0, station.y, -1.2];
        const scale = wide ? 1 : isHero ? 0.62 : 0.85;
        return (
          <group key={station.y} position={position} scale={scale}>
            {index === 0 && <HeroReactor {...props} coarse={coarse} />}
            {index === 1 && <GearTrain {...props} />}
            {index === 2 && <RoboticArm {...props} />}
            {index === 3 && <Drone {...props} />}
            {index === 4 && <CircuitBoard {...props} />}
            {index === 5 && <EnergyCore {...props} coarse={coarse} />}
          </group>
        );
      })}

      {/* Constellation dust threading the descent. */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dust, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={LINE}
          size={0.02}
          transparent
          opacity={0.36}
          sizeAttenuation
        />
      </points>
    </>
  );
}
