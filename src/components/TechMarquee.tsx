"use client";

import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef } from "react";
import { marquee } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/media";

/** Percent of one copy's width moved per second at rest. */
const BASE_SPEED = 3;

const wrap = (min: number, max: number, value: number) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

function Items({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {marquee.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-7 font-display text-xl font-medium whitespace-nowrap text-text md:px-9 md:text-2xl">
            {item}
          </span>
          <span aria-hidden="true" className="text-lg text-apricot">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Infinite tech-stack strip. Pauses on hover, speeds up a little with scroll velocity. */
export function TechMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = usePrefersReducedMotion();
  const hovering = useRef(false);
  const speed = useSpring(1, { stiffness: 80, damping: 20 });

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [-2000, 0, 2000], [2, 0, 2], { clamp: true });
  // Two identical copies: moving across one copy's width (-50% of the track) loops seamlessly.
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (!inView || reduced) return;
    speed.set(hovering.current ? 0 : 1);
    const move = -(BASE_SPEED / 2) * (delta / 1000) * speed.get() * (1 + velocityFactor.get());
    baseX.set(baseX.get() + move);
  });

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Technologies I work with"
      className="relative overflow-hidden border-y border-border/60 bg-bg-strip py-6"
      onPointerEnter={() => (hovering.current = true)}
      onPointerLeave={() => (hovering.current = false)}
    >
      <motion.div className="flex w-max" style={reduced ? undefined : { x }}>
        <Items />
        <Items hidden />
      </motion.div>
    </div>
  );
}
