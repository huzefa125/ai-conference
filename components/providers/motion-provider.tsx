"use client";

import type { ReactNode } from "react";
import { LazyMotion } from "motion/react";

const loadFeatures = () => import("./motion-features").then((x) => x.default);

/** Loads the animation engine after the page is shown. Animate with `m.div`, never `motion.div` (strict throws). */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
