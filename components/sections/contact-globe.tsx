"use client";

import * as React from "react";
import type { Arc, Marker } from "cobe";
import { useReducedMotion } from "@/components/providers/use-reduced-motion";

type CreateGlobe = typeof import("cobe").default;

/*
 * A dotted WebGL globe (cobe) centered on the United States, with arcs flying in from cities researchers travel from.
 * It sways gently around North America, can be dragged, pauses while off screen, and stays still for reduced motion.
 */

type LatLon = [number, number];

// Geographic center of the contiguous United States. Swap for the host city's coordinates once confirmed.
const HOST: LatLon = [39.8283, -98.5795];

// Cities on the Americas-facing side of the globe, so the arcs stay visible while it sways.
const ORIGINS: LatLon[] = [
  [51.5072, -0.1276], // London
  [43.6532, -79.3832], // Toronto
  [49.2827, -123.1207], // Vancouver
  [19.4326, -99.1332], // Mexico City
  [4.711, -74.0721], // Bogotá
  [-12.0464, -77.0428], // Lima
  [-23.5505, -46.6333], // São Paulo
  [-34.6037, -58.3816], // Buenos Aires
  [21.3069, -157.8583], // Honolulu
];

// Site blue (#0052ff) as 0–1 RGB, as cobe expects.
const BLUE: [number, number, number] = [0, 0.322, 1];
// Site cyan (#00b8d9) for the flight paths.
const CYAN: [number, number, number] = [0, 0.722, 0.851];

const MARKERS: Marker[] = [
  { location: HOST, size: 0.1, color: BLUE },
  ...ORIGINS.map((location) => ({ location, size: 0.035 })),
];
const ARCS: Arc[] = ORIGINS.map((from) => ({ from, to: HOST }));

/** cobe's rotation for a longitude: puts that meridian facing the viewer. */
const phiFor = (lon: number) => Math.PI - ((lon * Math.PI) / 180 - Math.PI / 2);
const BASE_PHI = phiFor(HOST[1]);
const THETA = 0.28; // tilt so the northern hemisphere (and the host) sits a little higher
const SWAY = 0.55; // radians either side of the host
const SWAY_SPEED = 0.18; // radians of sway phase per second

export default function ContactGlobe({ className }: { className?: string }) {
  const reduce = useReducedMotion() ?? false;
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const drag = React.useRef<{ startX: number; offset: number } | null>(null);
  const dragOffset = React.useRef(0);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    // The globe is below the fold, so its library loads only when the visitor scrolls near it.
    let stop: (() => void) | undefined;
    let cancelled = false;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        import("cobe").then(({ default: createGlobe }) => {
          if (!cancelled) stop = run(createGlobe, wrap, canvas);
        });
      },
      { rootMargin: "200px" },
    );
    near.observe(wrap);

    function run(createGlobe: CreateGlobe, wrap: HTMLDivElement, canvas: HTMLCanvasElement) {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let size = wrap.clientWidth;
    let frame = 0;
    let visible = true;
    let swayPhase = 0;
    let last = performance.now();

    const setPixels = () => {
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
    };
    setPixels();

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: size * dpr,
      height: size * dpr,
      phi: BASE_PHI,
      theta: THETA,
      dark: 0,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.94, 0.95, 0.98],
      markerColor: BLUE,
      glowColor: [0.9, 0.93, 1],
      markers: MARKERS,
      arcs: ARCS,
      arcColor: CYAN,
      arcWidth: 0.6,
      arcHeight: 0.28,
      markerElevation: 0.01,
    });

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // While dragging, hold the sway; otherwise ease the drag offset back toward the host.
      if (!drag.current) {
        if (!reduce) swayPhase += dt * SWAY_SPEED * Math.PI * 2 * 0.25;
        dragOffset.current *= 0.96;
      }
      const sway = reduce ? 0 : Math.sin(swayPhase) * SWAY;
      globe.update({ phi: BASE_PHI + sway + dragOffset.current, width: size * dpr, height: size * dpr });
      if (visible) frame = requestAnimationFrame(render);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      last = performance.now();
      frame = requestAnimationFrame(render);
    };

    // Keep the canvas sharp when the layout changes.
    const resizer = new ResizeObserver(() => {
      size = wrap.clientWidth;
      setPixels();
      globe.update({ width: size * dpr, height: size * dpr });
    });
    resizer.observe(wrap);

    // Stop drawing while the globe is off screen.
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(frame);
    });
    watcher.observe(wrap);

    start();
    const fadeIn = window.setTimeout(() => setReady(true), 60);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(fadeIn);
      resizer.disconnect();
      watcher.disconnect();
      globe.destroy();
    };
    }

    return () => {
      cancelled = true;
      near.disconnect();
      stop?.();
    };
  }, [reduce]);

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    drag.current = { startX: e.clientX, offset: dragOffset.current };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drag.current) return;
    const width = wrapRef.current?.clientWidth || 1;
    dragOffset.current = drag.current.offset + ((e.clientX - drag.current.startX) / width) * Math.PI;
  };
  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div ref={wrapRef} className={`relative aspect-square w-full ${className ?? ""}`}>
      <canvas
        ref={canvasRef}
        aria-label="Globe with flight paths from cities around the world to the United States"
        role="img"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`h-full w-full cursor-grab touch-pan-y transition-opacity duration-1000 active:cursor-grabbing ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
