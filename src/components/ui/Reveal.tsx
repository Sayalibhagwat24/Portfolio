"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, stagger, VIEWPORT } from "@/lib/motion";

type Tag = "div" | "li" | "ul" | "article" | "header";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
};

/** Fades + un-blurs its content when it scrolls into view (once). */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      data-reveal
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
}

/** Container that staggers its <RevealItem> children into view. */
export function RevealGroup({
  children,
  className,
  as = "div",
  gap = 0.1,
  delay = 0,
}: RevealProps & { gap?: number }) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={stagger(gap, delay)}
    >
      {children}
    </Component>
  );
}

export function RevealItem({ children, className, as = "div" }: Omit<RevealProps, "delay">) {
  const Component = motion[as];
  return (
    <Component data-reveal className={className} variants={fadeUp}>
      {children}
    </Component>
  );
}
