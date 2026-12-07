"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/media";

/**
 * Two very soft colour blobs behind the page. They drift on a slow 14s CSS
 * loop and shift a little with scroll. Radial gradients (not CSS blur) keep
 * them cheap to render.
 */
export function BackgroundBlobs() {
  const reduced = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const yA = useTransform(scrollY, [0, 4000], [0, reduced ? 0 : -220]);
  const yB = useTransform(scrollY, [0, 4000], [0, reduced ? 0 : 180]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div style={{ y: yA }} className="absolute -top-[18vh] -right-[14vw] size-[70vmax]">
        <div className="size-full animate-drift-a rounded-full bg-[radial-gradient(closest-side,var(--color-lavender),transparent)] opacity-[0.15]" />
      </motion.div>
      <motion.div style={{ y: yB }} className="absolute top-[38vh] -left-[24vw] size-[60vmax]">
        <div className="size-full animate-drift-b rounded-full bg-[radial-gradient(closest-side,var(--color-apricot),transparent)] opacity-[0.12]" />
      </motion.div>
    </div>
  );
}
