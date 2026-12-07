"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import type { Stat } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/media";
import { cn } from "@/lib/cn";

/** Stat tile whose number counts up from 0 when it scrolls into view. */
export function StatCard({ stat }: { stat: Stat }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(cardRef, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = usePrefersReducedMotion();
  const { value } = stat;

  // Before the card is visible, show 0 (the server renders the final value for SEO / no-JS).
  useEffect(() => {
    if (value === undefined || reduced || inView || !numberRef.current) return;
    numberRef.current.textContent = "0";
  }, [value, reduced, inView]);

  useEffect(() => {
    if (value === undefined || reduced || !inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (latest) => {
        if (numberRef.current) numberRef.current.textContent = String(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [value, reduced, inView]);

  const display = `${stat.prefix ?? ""}${value ?? ""}${stat.suffix ?? ""}`;
  const accent = stat.accent === "apricot" ? "text-apricot" : "text-lavender";

  return (
    <div
      ref={cardRef}
      className="h-full rounded-card border border-border bg-surface p-6 transition-colors duration-500 hover:border-apricot/60 md:p-7"
    >
      <p
        className={cn(
          "font-display font-bold tracking-tight",
          // Text-only values (e.g. "Elite+Silver") are longer than numbers, so they get a smaller size.
          value === undefined ? "text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-[1.1]" : "text-stat",
          accent,
        )}
      >
        <span className="sr-only">{display}</span>
        <span aria-hidden="true" className="tabular-nums">
          {stat.prefix?.split("+").map((part, i, parts) => (
            <span key={part}>
              {part}
              {i < parts.length - 1 && (
                <>
                  +<wbr />
                </>
              )}
            </span>
          ))}
          {value !== undefined && <span ref={numberRef}>{value}</span>}
          {stat.suffix}
        </span>
      </p>
      <p className="mt-3 text-sm leading-snug text-muted">{stat.label}</p>
    </div>
  );
}
