"use client";

import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import { useSpring } from "motion/react";
import { usePointerEffects } from "./media";

const SPRING = { stiffness: 160, damping: 18, mass: 0.6 };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * 3D tilt toward the cursor. Attach `ref` to the element whose box is measured
 * and spread `handlers` on the element that listens for the pointer (often the same).
 * Disabled on touch devices and with reduced motion.
 */
export function useTilt<T extends HTMLElement>(maxDegrees = 6) {
  const ref = useRef<T>(null);
  const enabled = usePointerEffects();
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);

  const onPointerMove = (event: ReactPointerEvent) => {
    const el = ref.current;
    if (!enabled || !el) return;
    const rect = el.getBoundingClientRect();
    const px = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
    const py = clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);
    rotateY.set(px * maxDegrees * 2);
    rotateX.set(-py * maxDegrees * 2);
  };

  const onPointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return {
    ref,
    style: { rotateX, rotateY, transformPerspective: 1000 },
    handlers: { onPointerMove, onPointerLeave },
  };
}
