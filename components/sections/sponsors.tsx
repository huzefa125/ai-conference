"use client";

import * as React from "react";
import Link from "next/link";
import { SmartImage } from "@/components/ui/smart-image";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { iconFor } from "@/lib/icons";
import { useContent } from "@/components/providers/content-provider";
import type { SponsorSlot } from "@/lib/data/site";

const EDGE_FADE =
  "[-webkit-mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)] [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]";

/** One scrolling strip. The list is doubled and slid by -50%, so it loops without a seam. */
function Strip({
  slots,
  big,
  reverse,
  reduce,
}: {
  slots: SponsorSlot[];
  big?: boolean;
  reverse?: boolean;
  reduce: boolean | null;
}) {
  // Short lists are repeated so one copy is always wider than the screen.
  const base = slots.length ? Array.from({ length: Math.ceil(8 / slots.length) }, () => slots).flat() : [];
  const items = reduce ? slots : [...base, ...base];
  return (
    <div className={clsx("overflow-hidden", EDGE_FADE)}>
      <ul
        className={clsx(
          "flex w-max items-center hover:[animation-play-state:paused]",
          reduce ? "mx-auto flex-wrap justify-center" : "animate-marquee",
          !reduce && (big ? "[animation-duration:45s]" : "[animation-duration:38s]"),
          !reduce && reverse && "[animation-direction:reverse]"
        )}
      >
        {items.map((s, i) => (
          <li
            key={`${s.name}-${i}`}
            aria-hidden={(!reduce && i >= base.length) || undefined}
            className={clsx(
              "group flex shrink-0 items-center",
              s.logo ? (big ? "pr-4 sm:pr-6" : "pr-3 sm:pr-4") : big ? "gap-4 pr-8 sm:gap-5 sm:pr-12" : "gap-3 pr-6 sm:pr-10"
            )}
          >
            {s.logo ? (
              <span
                className={clsx(
                  "flex items-center justify-center rounded-2xl border border-border bg-white transition-colors group-hover:border-primary",
                  big ? "h-24 w-56 px-6 sm:h-32 sm:w-80 sm:px-8" : "h-16 w-36 px-4 sm:h-20 sm:w-44"
                )}
              >
                <span className="relative block h-[75%] w-full">
                  <SmartImage src={s.logo} alt={s.name} fill sizes={big ? "320px" : "176px"} className="object-contain" />
                </span>
              </span>
            ) : (
              <>
                {s.icon && (
                  <span className="text-primary">
                    {React.createElement(iconFor(s.icon), { weight: "duotone", size: big ? 40 : 24 })}
                  </span>
                )}
                <span
                  className={clsx(
                    "whitespace-nowrap tracking-tight transition-colors group-hover:text-primary",
                    big
                      ? "text-[clamp(2rem,6vw,4.5rem)] font-bold leading-none text-foreground"
                      : "text-xl font-semibold text-muted-foreground sm:text-2xl"
                  )}
                >
                  {s.name}
                </span>
              </>
            )}
            {/* Divider dot between names (logo tiles separate themselves) */}
            {!s.logo && <span
              aria-hidden
              className={clsx("shrink-0 rounded-full bg-primary/30", big ? "ml-4 h-3 w-3 sm:ml-7" : "ml-3 h-2 w-2 sm:ml-6")}
            />}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Sponsors: short centered heading, then two strips drifting in opposite directions:
 * headline partners in large type, other partners smaller underneath. Hover pauses a strip.
 */
export default function Sponsors({ id = "sponsors", className = "" }: { id?: string; className?: string }) {
  const { sponsors: SPONSORS } = useContent();
  const reduce = useReducedMotion();
  const [headline, ...rest] = SPONSORS;
  const partners = rest.flatMap((g) => g.slots);

  const enter = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id={id} className={clsx("w-full overflow-hidden py-16 md:py-24", className)}>
      <div className="container mx-auto px-4 text-center">
        <motion.p {...enter()} className="atlas-eyebrow font-mono text-xs font-semibold uppercase tracking-[0.22em] text-tertiary-ink">
          Sponsors &amp; partners
        </motion.p>
        <motion.h2 {...enter(0.08)} className="mx-auto mt-4 max-w-3xl text-3xl tracking-tight text-foreground sm:text-4xl md:text-5xl">
          The organisations backing <span className="whitespace-nowrap text-primary">better care</span>
        </motion.h2>
      </div>

      <motion.div {...enter(0.16)} className="mt-12 space-y-4 md:mt-16 md:space-y-6">
        {headline && <Strip slots={headline.slots} big reduce={reduce} />}
        {partners.length > 0 && <Strip slots={partners} reverse reduce={reduce} />}
      </motion.div>

      <motion.div {...enter(0.24)} className="mt-12 text-center md:mt-16">
        <Link href="/contact?topic=Sponsorship" className="atlas-btn inline-flex">
          Become a sponsor
          <ArrowRight />
        </Link>
      </motion.div>
    </section>
  );
}
