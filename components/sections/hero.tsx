import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getContent } from "@/lib/content";
import { DISPLAY_FONT } from "@/components/ui/display-font";
import { SmartImage } from "@/components/ui/smart-image";
import { EventStatus, HeroClip } from "@/components/sections/hero-client";

/*
 * Rendered on the server and animated with CSS (atlas-* classes in globals.css), so the hero is visible before
 * any JavaScript runs. Nothing starts hidden: text and poster move into place but are painted straight away.
 */

// Hero video (muted, looping). Re-encode with:
// ffmpeg -i in.mp4 -an -vf scale=960:-2 -c:v libx264 -preset slow -crf 29 -movflags +faststart out.mp4
const VIDEO_SRC = "/videos/hero-science-960.mp4";
// A frame from the DNA part of the clip: shown until the video plays and, for reduced motion, instead of it.
const VIDEO_POSTER = "/videos/hero-science-poster.jpg";

/** A headline line that slides up inside a mask. */
function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.04em]">
      <span className="atlas-line block" style={{ animationDelay: `${delay}s` }}>
        {children}
      </span>
    </span>
  );
}

/** Odometer digit: spins a full turn of 0-9, then lands on its value. */
function Digit({ value, delay }: { value: number; delay: number }) {
  const reel = [...Array.from({ length: 10 }, (_, i) => i), ...Array.from({ length: value + 1 }, (_, i) => i)];
  return (
    <span className="inline-block h-[1em] overflow-hidden align-top">
      <span
        className="atlas-reel flex flex-col items-center tabular-nums"
        style={{ "--reel-end": `-${reel.length - 1}em`, animationDelay: `${delay}s` } as React.CSSProperties}
      >
        {/* Digits are drawn with CSS content so they never become page text (search engines would read
            "2026012345…" in the H1 otherwise). */}
        {reel.map((n, i) => (
          <span key={i} data-n={n} className="block h-[1em] leading-none before:content-[attr(data-n)]" />
        ))}
      </span>
    </span>
  );
}

function HeroVideo() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl bg-[var(--atlas-navy)]">
      <Image src={VIDEO_POSTER} alt="" fill preload fetchPriority="high" sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
      <HeroClip src={VIDEO_SRC} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 to-transparent" />

      {/* Caption */}
      <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-widest text-white sm:text-[12px]">
        <span className="truncate">Five disciplines · One room</span>
        <span className="shrink-0">USA</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export default async function AtlasHero() {
  const { speakers, venue } = await getContent();
  const AVATARS = speakers.filter((s) => s.photo).slice(0, 3);
  // Metadata strip under the hero, from the event details and stats in the site content.
  const detail = (label: string) => venue.details.find((d) => d.label === label)?.value;
  const capacity = venue.stats.find((s) => s.label === "Attendees")?.value;
  const META = [
    { label: "Dates", value: detail("Dates") ?? "To be announced" },
    { label: "Venue", value: detail("City") ?? "To be announced" },
    { label: "Capacity", value: capacity ? `${capacity} attendees` : "To be announced" },
    { label: "Format", value: detail("Format") ?? "Hybrid" },
  ];

  return (
    // Fills exactly one screen under the navbar (~8.75rem) on desktop.
    <section className="flex flex-col lg:h-[calc(100svh-8.75rem)] lg:min-h-[560px]">
      <div className="container mx-auto grid min-h-0 flex-1 gap-8 px-4 pb-8 pt-4 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pb-10">
        {/* Left: type */}
        <div className="relative isolate flex min-h-0 flex-col justify-center">
          <h1 className="font-heading text-[clamp(2.3rem,10vw,4.5rem)] font-bold lg:text-[clamp(3rem,min(4.9vw,10vh),6rem)] leading-[0.98] tracking-[-0.02em] text-foreground">
            <Line delay={0}>Atlas Conference</Line>{" "}
            <Line delay={0.05}>Global Summit</Line>{" "}
            <Line delay={0.1}>
              {/* Odometer roll. The reels are hidden from copy, selection and screen readers; the sr-only "2026"
                  is what gets copied and read, so the text stays clean. */}
              <span className="text-primary">
                <span className="sr-only">2026</span>
                <span aria-hidden className="inline-flex select-none">
                  {[2, 0, 2, 6].map((d, i) => (
                    <Digit key={i} value={d} delay={i * 0.06} />
                  ))}
                </span>
              </span>
            </Line>
          </h1>

          <div className="mt-[clamp(1.5rem,5vh,3.5rem)] flex flex-col gap-6 sm:flex-row sm:items-stretch">
            {/* Blue date block */}
            <div
              className="atlas-enter flex shrink-0 flex-col justify-between rounded-2xl bg-primary px-5 py-4 text-white sm:w-52"
            >
              <p className="font-mono text-[12px] font-semibold uppercase tracking-widest text-white">{detail("Dates") ?? "To be announced"}</p>
              <p className="mt-2 font-heading text-[1.7rem] font-bold leading-none tracking-tight">{detail("City") ?? "USA"}</p>
              <EventStatus />
            </div>

            {/* Copy + speakers */}
            <div className="flex flex-col justify-between gap-4">
              <p className={`${DISPLAY_FONT} max-w-sm text-balance text-[1.2rem] font-semibold leading-[1.3] text-tertiary-strong sm:text-[1.35rem]`}>
                Advancing healthcare through research, innovation and collaboration.
              </p>

              <div>
                <Link href="/#speakers" className="group inline-flex items-center gap-3">
                  <span className="flex">
                    {AVATARS.map((s, i) => (
                      <span
                        key={i}
                        className="-ml-3 transition-[margin] duration-300 first:ml-0 group-hover:-ml-1 group-hover:first:ml-0"
                      >
                        <SmartImage src={s.photo} alt="" width={40} height={40} className="h-10 w-10 rounded-full border-2 border-background object-cover" />
                      </span>
                    ))}
                  </span>
                  <span className="font-heading text-base font-bold leading-tight text-foreground">
                    Meet the
                    <br />
                    speakers
                  </span>
                  <ArrowUpRight
                    className="h-6 w-6 text-tertiary-strong transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    strokeWidth={2.5}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right: video fills the column height */}
        <div className="relative h-[60vw] max-h-[480px] min-h-0 lg:h-full lg:max-h-none">
          <HeroVideo />
        </div>
      </div>

      {/* Metadata strip: anchors the bottom of the hero */}
      <div className="container mx-auto px-4 pb-6 lg:pb-8">
        <dl className="grid grid-cols-2 border-y border-border sm:grid-cols-4">
          {META.map((m, i) => (
            <div
              key={m.label}
              className={`py-4 sm:px-6 sm:first:pl-0 ${i % 2 === 1 ? "border-l border-border pl-4" : ""} ${i >= 2 ? "border-t border-border sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""}`}
            >
              <dt className="font-mono text-[12px] font-semibold uppercase tracking-[0.2em] text-tertiary-ink">{m.label}</dt>
              <dd className="mt-1 font-heading text-sm font-semibold text-foreground sm:text-base">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
