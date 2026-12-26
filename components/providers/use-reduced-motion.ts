"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Hydration-safe version of motion's useReducedMotion. The server and the hydration pass both see `false`,
 * so the HTML always matches; React then re-renders with the visitor's real setting.
 * (motion's own hook reads the media query during hydration, which made reduced-motion visitors hit
 * hydration mismatches.)
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
