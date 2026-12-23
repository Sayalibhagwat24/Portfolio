"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePointerEffects } from "@/lib/media";

/**
 * Instrument-style pointer overlay: faint full-bleed crosshair that tracks the
 * cursor precisely, a lagging reticle ring, and a live X/Y readout. The native
 * cursor stays visible for usability. Desktop fine-pointer only.
 */
export function CrosshairCursor() {
  const enabled = usePointerEffects();
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);

  // Precise (crosshair) vs. eased (reticle) tracking.
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const rx = useSpring(mx, { stiffness: 350, damping: 30, mass: 0.5 });
  const ry = useSpring(my, { stiffness: 350, damping: 30, mass: 0.5 });

  const xLabel = useRef<HTMLSpanElement>(null);
  const yLabel = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set(e.clientX);
      my.set(e.clientY);
      if (xLabel.current) xLabel.current.textContent = String(Math.round(e.clientX)).padStart(4, "0");
      if (yLabel.current) yLabel.current.textContent = String(Math.round(e.clientY)).padStart(4, "0");
      setVisible(true);
      const t = e.target as Element | null;
      setActive(!!t?.closest("a,button,[role='button'],input,textarea,select,summary"));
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
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Full-bleed crosshair */}
      <motion.div
        className="absolute top-0 bottom-0 w-px bg-apricot/20"
        style={{ x: mx, left: 0 }}
      />
      <motion.div
        className="absolute right-0 left-0 h-px bg-apricot/20"
        style={{ y: my, top: 0 }}
      />

      {/* Reticle */}
      <motion.div
        className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
        style={{ x: rx, y: ry }}
      >
        <div
          className={`relative grid place-items-center transition-[width,height,border-color] duration-200 ${
            active ? "size-9 border-mint" : "size-6 border-apricot"
          } border`}
          style={{ borderRadius: active ? 999 : 2 }}
        >
          <span className={`size-1 rounded-full ${active ? "bg-mint" : "bg-apricot"}`} />
        </div>
      </motion.div>

      {/* Readout */}
      <motion.div
        className="absolute top-0 left-0 translate-x-5 translate-y-5 font-mono text-[10px] tracking-wider text-apricot/70"
        style={{ x: rx, y: ry }}
      >
        <span ref={xLabel}>0000</span>
        <span className="text-faint">·</span>
        <span ref={yLabel}>0000</span>
      </motion.div>
    </div>
  );
}
