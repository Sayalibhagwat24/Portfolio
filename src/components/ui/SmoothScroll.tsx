"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { scrollToHash } from "@/lib/scroll";

/** Intercepts in-page anchor clicks so they scroll smoothly through Lenis and move focus. */
function AnchorHandler() {
  const lenis = useLenis();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a[href^='#']");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const hash = anchor.getAttribute("href") ?? "";
      if (scrollToHash(hash, lenis)) event.preventDefault();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  return null;
}

/** Lenis smooth scrolling + site-wide motion settings. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.1, respectReducedMotion: true }}>
        <AnchorHandler />
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
