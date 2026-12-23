"use client";

import { motion, useSpring } from "motion/react";
import { useRef, type ReactNode, type PointerEvent as ReactPointerEvent } from "react";
import { usePointerEffects } from "@/lib/media";
import { cn } from "@/lib/cn";

const SPRING = { stiffness: 220, damping: 16, mass: 0.4 };

export const buttonStyles = {
  base: "group relative inline-flex items-center justify-center gap-2 rounded-sm font-mono font-bold transition-[background-color,color,border-color,box-shadow] duration-300 ease-soft",
  /** Default size — pass `sized={false}` and your own padding / text size to override. */
  size: "px-6 py-3.5 text-sm",
  primary: "bg-apricot text-ink hover:shadow-[0_0_34px_-6px_var(--color-apricot)]",
  outline: "border border-border text-text hover:border-apricot hover:text-apricot hover:bg-apricot/5",
};

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  /** Opens in a new tab with rel="noopener noreferrer". */
  external?: boolean;
  download?: boolean;
  ariaLabel?: string;
  /** How strongly the button follows the cursor (0–1). */
  strength?: number;
  /** Apply the default padding and text size. */
  sized?: boolean;
};

/** A link-button that gently pulls toward the cursor (desktop only). */
export function MagneticButton({
  href,
  children,
  variant = "primary",
  className,
  external = false,
  download = false,
  ariaLabel,
  strength = 0.3,
  sized = true,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const enabled = usePointerEffects();
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  const onPointerMove = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!enabled || !el) return;
    const rect = el.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      aria-label={ariaLabel}
      download={download || undefined}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={{ x, y }}
      whileTap={{ scale: 0.97 }}
      className={cn(buttonStyles.base, sized && buttonStyles.size, buttonStyles[variant], className)}
    >
      {children}
    </motion.a>
  );
}
