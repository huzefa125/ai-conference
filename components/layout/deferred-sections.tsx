"use client";

import * as React from "react";

const EVENTS = ["scroll", "wheel", "touchstart", "pointermove", "pointerdown", "keydown"] as const;

/**
 * <main> whose sections after the hero are not laid out until the visitor does anything (see .atlas-deferred
 * in globals.css). The full HTML is always there for search engines. Sections are then revealed one per frame, so
 * the first touch stays quick, and anchor links and scroll animations measure real heights.
 */
export function DeferredMain({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const main = ref.current;
    if (!main) return;
    let frame = 0;
    const stopListening = () => EVENTS.forEach((e) => window.removeEventListener(e, reveal));
    const reveal = () => {
      stopListening();
      const sections = [...main.children].slice(1) as HTMLElement[];
      const next = () => {
        const el = sections.shift();
        if (!el) return;
        el.style.contentVisibility = "visible";
        frame = requestAnimationFrame(next);
      };
      next();
    };
    // Arriving on /#agenda or coming back to a scrolled page needs real heights at once.
    if (window.location.hash || window.scrollY > 0) {
      main.classList.remove("atlas-deferred");
      if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
      return;
    }
    EVENTS.forEach((e) => window.addEventListener(e, reveal, { passive: true }));
    return () => {
      stopListening();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main ref={ref} className="atlas-deferred">
      {children}
    </main>
  );
}
