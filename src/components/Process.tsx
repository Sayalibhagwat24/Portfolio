"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { processSection } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/media";
import { cn } from "@/lib/cn";
import { SectionHeading } from "./ui/SectionHeading";
import { RevealGroup, RevealItem } from "./ui/Reveal";

const steps = processSection.steps;

/** Five build steps. An apricot line draws as you scroll and each step lights up in turn. */
export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const [lit, setLit] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setLit(Math.min(steps.length, Math.floor(value * steps.length + 0.35)));
  });

  const litCount = reduced ? steps.length : lit;

  return (
    <section id="process" aria-labelledby="process-heading" className="py-section">
      <div className="shell">
        <SectionHeading id="process-heading" number={processSection.number} label={processSection.label}>
          {processSection.heading}
        </SectionHeading>

        <div className="relative mt-14">
          {/* Track + drawn line: horizontal on md+, vertical on mobile */}
          <div aria-hidden="true" className="absolute top-0 left-[5px] h-full w-px bg-border md:left-0 md:h-px md:w-full" />
          <motion.div
            aria-hidden="true"
            style={reduced ? undefined : { scaleX: progress }}
            className="absolute top-0 left-0 hidden h-0.5 w-full origin-left bg-apricot md:block"
          />
          <motion.div
            aria-hidden="true"
            style={reduced ? undefined : { scaleY: progress }}
            className="absolute top-0 left-[4.5px] h-full w-0.5 origin-top bg-apricot md:hidden"
          />

          <RevealGroup as="div" gap={0.08}>
            <ol ref={ref} className="grid gap-10 pl-9 md:grid-cols-5 md:gap-6 md:pt-8 md:pl-0">
              {steps.map((step, i) => {
                const on = i < litCount;
                return (
                  <RevealItem as="li" key={step.title} className="relative">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-1 -left-9 size-3 rounded-full border-2 transition-[background-color,border-color,transform] duration-500 md:-top-[2.4rem] md:left-0",
                        on ? "scale-110 border-apricot bg-apricot" : "border-border bg-bg",
                      )}
                    />
                    <p className="font-mono text-sm text-apricot">{String(i + 1).padStart(2, "0")}</p>
                    <h3
                      className={cn(
                        "mt-2 font-display text-lg font-semibold transition-colors duration-500",
                        on ? "text-text" : "text-muted",
                      )}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
                  </RevealItem>
                );
              })}
            </ol>
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
