"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Site-wide environmental backdrop — the connective tissue that turns
 * separate pages and sections into one continuous space.
 *
 * Three layers, all pure CSS driven by two custom properties:
 *  • a technical grid whose visible region travels down the page with scroll
 *    (`--journey`), like a work light moving along a blueprint;
 *  • two large light fields that drift and cross as the journey progresses;
 *  • a faint pointer halo on hover-capable devices.
 *
 * JavaScript only writes numbers at rAF rate — compositing stays on the GPU.
 * Under prefers-reduced-motion the backdrop renders once, statically.
 */
export function Atmosphere() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  // Scroll → --journey (0 at top of page, 1 at bottom).
  useEffect(() => {
    if (reducedMotion) return;
    const node = ref.current;
    if (!node) return;

    let frame = 0;
    const write = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      node.style.setProperty(
        "--journey",
        (max > 0 ? window.scrollY / max : 0).toFixed(4),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(write);
    };

    write();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  // Pointer → halo position. Hover-capable, fine pointers only.
  useEffect(() => {
    if (reducedMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    const node = ref.current;
    if (!node) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const write = () => {
      frame = 0;
      node.style.setProperty("--pointer-x", `${x}px`);
      node.style.setProperty("--pointer-y", `${y}px`);
      node.style.setProperty("--pointer-active", "1");
    };
    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(write);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="atmosphere pointer-events-none fixed inset-0 -z-10"
    >
      <div className="atmosphere-grid absolute inset-0" />
      <div className="atmosphere-field-a absolute inset-0" />
      <div className="atmosphere-field-b absolute inset-0" />
      <div className="atmosphere-pointer absolute inset-0" />
    </div>
  );
}
