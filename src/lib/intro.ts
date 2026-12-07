"use client";

import { useSyncExternalStore } from "react";

/**
 * Tracks whether the first-visit intro loader has finished, so the hero can
 * start its entrance right as the loader slides away.
 *
 * An inline script in <head> sets `data-intro="seen"` on <html> when this
 * session has already seen the intro (or the user prefers reduced motion).
 */
export const INTRO_KEY = "sayali-intro-seen";

let done = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  done = true;
  listeners.forEach((listener) => listener());
}

function getSnapshot() {
  return done || document.documentElement.dataset.intro === "seen";
}

export function useIntroDone(): boolean {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot,
    () => false,
  );
}

/** Starts the CSS hero entrance (see "Intro + hero entrance" in globals.css). */
export function setPageReady() {
  document.documentElement.dataset.ready = "";
}

/**
 * Inline script (runs before first paint): on repeat visits or with reduced
 * motion it skips the intro and starts the hero entrance immediately.
 */
export const introScript = `(function(){var d=document.documentElement;function s(){d.dataset.intro="seen";d.dataset.ready=""}try{if(sessionStorage.getItem("${INTRO_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)s()}catch(e){s()}})()`;
