import { ExtrudeGeometry, Shape } from "three";

/**
 * Builds a spur-gear outline (involute-ish trapezoidal teeth) and extrudes it
 * into a solid gear with a bore. Pure geometry — cached and reused so many
 * gears share one buffer where possible.
 */
export function makeGearGeometry(
  teeth: number,
  radius: number,
  thickness: number,
  bore: number,
): ExtrudeGeometry {
  const shape = new Shape();
  const toothAngle = (Math.PI * 2) / teeth;
  const addendum = radius * 0.16;
  const rOuter = radius + addendum;
  const rRoot = radius - addendum * 0.6;

  for (let i = 0; i < teeth; i++) {
    const a = i * toothAngle;
    // Four points per tooth: root-in, tip-in, tip-out, root-out.
    const p = [
      [a + toothAngle * 0.04, rRoot],
      [a + toothAngle * 0.2, rOuter],
      [a + toothAngle * 0.3, rOuter],
      [a + toothAngle * 0.46, rRoot],
    ] as const;
    p.forEach(([angle, r], index) => {
      const x = Math.cos(angle) * r;
      const y = Math.sin(angle) * r;
      if (i === 0 && index === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    });
  }
  shape.closePath();

  // Central bore.
  const hole = new Shape();
  hole.absarc(0, 0, bore, 0, Math.PI * 2, false);
  shape.holes.push(hole);

  const geometry = new ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: thickness * 0.12,
    bevelSize: radius * 0.02,
    bevelSegments: 1,
    steps: 1,
  });
  geometry.center();
  geometry.computeVertexNormals();
  return geometry;
}
