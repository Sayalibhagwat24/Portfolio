"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import { INTRO_KEY, markIntroDone, setPageReady } from "@/lib/intro";
import { profile } from "@/data/portfolio";

/** Logo draw (0.8s) + short hold, then the curtain lifts. */
const SHOW_MS = 1050;
const LIFT_MS = 700;

/**
 * First-visit intro: the `sayali.` logo draws in, then the screen slides up.
 * Server-rendered so it covers the page from the first paint. All motion is CSS
 * (see globals.css); this component only decides *when* to lift the curtain.
 */
export function IntroLoader() {
  const lenis = useLenis();
  const ref = useRef<HTMLDivElement>(null);
  const lenisRef = useRef(lenis);
  const playing = useRef(false);

  // Lenis is created after this component mounts: pause scrolling as soon as it exists.
  useEffect(() => {
    lenisRef.current = lenis;
    if (playing.current) lenis?.stop();
  }, [lenis]);

  useEffect(() => {
    if (document.documentElement.dataset.intro === "seen") {
      markIntroDone();
      return;
    }
    playing.current = true;
    lenisRef.current?.stop();
    let hideTimer = 0;
    const liftTimer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* storage blocked — the intro will simply play again next time */
      }
      setPageReady();
      markIntroDone();
      hideTimer = window.setTimeout(() => {
        playing.current = false;
        if (ref.current) ref.current.style.display = "none";
        lenisRef.current?.start();
      }, LIFT_MS);
    }, SHOW_MS);
    return () => {
      window.clearTimeout(liftTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="intro-loader fixed inset-0 z-[100] flex items-center justify-center bg-bg"
    >
      <svg viewBox="0 0 280 80" className="w-[min(64vw,300px)] overflow-visible" role="presentation">
        <text
          x="50%"
          y="58"
          textAnchor="middle"
          className="intro-logo font-display"
          fontSize="64"
          fontWeight="700"
          letterSpacing="-2"
          fill="var(--color-text)"
          stroke="var(--color-text)"
          strokeWidth="1.2"
        >
          {profile.logo}
          <tspan fill="var(--color-apricot)" stroke="var(--color-apricot)">
            .
          </tspan>
        </text>
      </svg>
    </div>
  );
}
