"use client";

import * as React from "react";

// Event window in the host city's local time, as ISO strings with the UTC offset, e.g.
// { start: "2027-05-12T09:00:00-05:00", end: "2027-05-14T17:00:00-05:00" }.
// PLACEHOLDER: null until the dates are confirmed; the status line then reads "Dates to be announced".
const EVENT_WINDOW = null as { start: string; end: string } | null;
const EVENT_START = EVENT_WINDOW ? new Date(EVENT_WINDOW.start).getTime() : NaN;
const EVENT_END = EVENT_WINDOW ? new Date(EVENT_WINDOW.end).getTime() : NaN;

/** Countdown before the event, "live" during it, a wrap line after. Client-only to avoid hydration drift. */
export function EventStatus() {
  const [now, setNow] = React.useState<number | null>(null);
  React.useEffect(() => {
    if (!EVENT_WINDOW) return;
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    // Once the event is over the line never changes, so there is nothing to keep ticking for.
    const id = window.setInterval(() => {
      tick();
      if (Date.now() > EVENT_END) window.clearInterval(id);
    }, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  let content: React.ReactNode = EVENT_WINDOW ? null : <span>Dates to be announced</span>;
  if (EVENT_WINDOW && now !== null) {
    if (now < EVENT_START) {
      const t = Math.floor((EVENT_START - now) / 1000);
      const p = (n: number) => String(n).padStart(2, "0");
      content = (
        <span className="tabular-nums">
          Starts in {Math.floor(t / 86400)}d {p(Math.floor((t % 86400) / 3600))}h {p(Math.floor((t % 3600) / 60))}m{" "}
          {p(t % 60)}s
        </span>
      );
    } else if (now <= EVENT_END) {
      const day = Math.min(3, Math.floor((now - EVENT_START) / 86400000) + 1);
      content = (
        <span className="inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
            <span className="relative h-2 w-2 rounded-full bg-white" />
          </span>
          Live now · Day {day} of 3
        </span>
      );
    } else {
      content = <span>That&apos;s a wrap. Thank you for joining us</span>;
    }
  }

  // Two lines of space are kept on every screen so the block does not grow when the text arrives.
  return <p className="mt-4 min-h-[2.5rem] font-mono text-[12px] uppercase leading-relaxed tracking-widest text-white">{content}</p>;
}

const START_EVENTS = ["pointermove", "pointerdown", "touchstart", "scroll", "keydown"] as const;
const FALLBACK_MS = 10_000;

/**
 * The looping clip, laid over the poster image. The file is only downloaded on the visitor's first move, tap,
 * scroll or key press (or after 10 seconds), so it never competes with the first paint. Reduced motion and
 * data saver keep the still poster.
 */
export function HeroClip({ src }: { src: string }) {
  const ref = React.useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cleanup = () => {
      window.clearTimeout(timer);
      START_EVENTS.forEach((e) => window.removeEventListener(e, start));
    };
    const start = () => {
      cleanup();
      video.src = src;
      video.muted = true;
      video.play().catch(() => {
        /* Autoplay blocked: the poster stays visible. */
      });
    };
    const timer = window.setTimeout(start, FALLBACK_MS);
    START_EVENTS.forEach((e) => window.addEventListener(e, start, { passive: true }));
    return cleanup;
  }, [src]);

  return (
    <video
      ref={ref}
      aria-hidden
      muted
      loop
      playsInline
      preload="none"
      onPlaying={() => setPlaying(true)}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
    />
  );
}
