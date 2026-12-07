"use client";

import type Lenis from "lenis";

/**
 * Smoothly scrolls to an in-page anchor and moves keyboard focus there,
 * so screen reader and keyboard users land in the right place.
 */
export function scrollToHash(hash: string, lenis: Lenis | undefined) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  const target = id === "" || id === "top" ? document.getElementById("top") : document.getElementById(id);
  if (!target) return false;

  if (lenis) {
    // `force` so it still works while Lenis is paused (e.g. mobile menu closing).
    lenis.scrollTo(target, { offset: 0, duration: 1.2, force: true });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
  history.replaceState(null, "", id === "top" ? window.location.pathname : `#${id}`);
  return true;
}
