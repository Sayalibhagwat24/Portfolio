"use client";

import { useScroll, useMotionValueEvent } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** L-shaped corner tick. */
function Corner({ className }: { className: string }) {
  return <span aria-hidden="true" className={`fixed z-40 size-4 border-apricot/40 ${className}`} />;
}

const BLOCKS = ["░", "▒", "▓", "█"];

/**
 * Fixed instrument chrome framing the viewport: corner brackets, rotated side
 * rails, a live IST clock and a scroll-telemetry meter. Purely decorative and
 * pointer-transparent; the real content and nav sit above it.
 */
export function HudFrame() {
  const [clock, setClock] = useState("");
  const { scrollYProgress } = useScroll();
  const meterRef = useRef<HTMLSpanElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setClock(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const pct = Math.round(v * 100);
    if (pctRef.current) pctRef.current.textContent = String(pct).padStart(3, "0");
    if (meterRef.current) {
      const filled = Math.round(v * 8);
      meterRef.current.textContent =
        BLOCKS[3]!.repeat(filled) + BLOCKS[0]!.repeat(8 - filled);
    }
  });

  return (
    <div aria-hidden="true" className="pointer-events-none">
      {/* Corner brackets */}
      <Corner className="top-3 left-3 border-t border-l" />
      <Corner className="top-3 right-3 border-t border-r" />
      <Corner className="bottom-3 left-3 border-b border-l" />
      <Corner className="bottom-3 right-3 border-b border-r" />

      {/* Left rail — identity */}
      <div className="fixed top-1/2 left-[0.55rem] z-40 hidden -translate-y-1/2 xl:block">
        <span className="block origin-center -rotate-90 font-mono text-[10px] tracking-[0.45em] whitespace-nowrap text-faint uppercase">
          Sayali&nbsp;Bhagwat<span className="text-apricot">{" // "}</span>Field&nbsp;Portfolio
        </span>
      </div>

      {/* Right rail — live clock */}
      <div className="fixed top-1/2 right-[0.55rem] z-40 hidden -translate-y-1/2 xl:block">
        <span className="block origin-center rotate-90 font-mono text-[10px] tracking-[0.4em] whitespace-nowrap text-faint uppercase">
          IST&nbsp;<span className="text-mint tabular-nums">{clock || "--:--:--"}</span>
        </span>
      </div>

      {/* Bottom-left — status */}
      <div className="fixed bottom-5 left-5 z-40 hidden items-center gap-2 font-mono text-[10px] tracking-widest text-faint uppercase md:flex">
        <span className="animate-pulse-dot size-1.5 rounded-full bg-mint" />
        Field&nbsp;Active
      </div>

      {/* Bottom-right — scroll telemetry */}
      <div className="fixed right-5 bottom-5 z-40 hidden items-center gap-2 font-mono text-[10px] tracking-widest text-faint uppercase md:flex">
        Scan
        <span ref={meterRef} className="text-apricot">
          ░░░░░░░░
        </span>
        <span ref={pctRef} className="text-text tabular-nums">
          000
        </span>
        %
      </div>
    </div>
  );
}
