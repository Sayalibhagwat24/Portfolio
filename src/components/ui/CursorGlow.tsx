"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { usePointerEffects } from "@/lib/media";

/** Soft apricot glow that follows the mouse. Desktop only; hidden on touch and reduced motion. */
export function CursorGlow() {
  const enabled = usePointerEffects();
  const [visible, setVisible] = useState(false);
  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const x = useSpring(mx, { stiffness: 120, damping: 22, mass: 0.6 });
  const y = useSpring(my, { stiffness: 120, damping: 22, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mx.set(event.clientX);
      my.set(event.clientY);
      setVisible(true);
    };
    const onLeave = () => setVisible(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, mx, my]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 -z-10 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--color-apricot),transparent)] transition-opacity duration-500"
      style={{ x, y, opacity: visible ? 0.1 : 0 }}
    />
  );
}
