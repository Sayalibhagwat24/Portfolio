import type { Transition, Variants } from "motion/react";

/** Signature easing for the whole site. */
export const EASE = [0.2, 0.8, 0.2, 1] as const;

export const transition = (duration = 0.7, delay = 0): Transition => ({
  duration,
  delay,
  ease: EASE,
});

/** Fade up + un-blur, used by scroll reveals. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: transition(0.8) },
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/** Shared viewport settings: animate once, a little before fully in view. */
export const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;
