"use client";

import { useSyncExternalStore } from "react";

/**
 * Hydration-safe media query hook: always `false` on the server and during
 * hydration, then the real value on the client.
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const usePrefersReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/** True on devices with a mouse / trackpad (not touch). */
export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)");

/** Rich pointer effects (tilt, magnetic, glow) only on fine pointers without reduced motion. */
export function usePointerEffects(): boolean {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  return fine && !reduced;
}

const noopSubscribe = () => () => {};

/** `false` on the server and during hydration, `true` afterwards. */
export function useHydrated(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
