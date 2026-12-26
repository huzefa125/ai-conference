import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DISPLAY_FONT } from "@/components/ui/display-font";
import { SmartImage } from "@/components/ui/smart-image";

export interface AboutHeroProps {
  eyebrow: string;
  /** Headline, one entry per line. The last line is set in brand blue. */
  lines: string[];
  /** Short accent line (display font) under the headline. */
  note: string;
  text: string;
  stats: { value: string; label: string }[];
  image: string;
  caption: string;
  link: { label: string; href: string };
}

/** A headline line that rises out of a mask (same motion as the home hero). */
function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.04em]">
      <span className="atlas-line block" style={{ animationDelay: `${delay}s` }}>
        {children}
      </span>
    </span>
  );
}

/** About page hero, built in the same language as the home hero: big uppercase type, a blue block, a full-height photo. */
export default function AboutHero({ eyebrow, lines, note, text, stats, image, caption, link }: AboutHeroProps) {

  return (
    <section className="flex flex-col lg:min-h-[calc(100svh-8.75rem)]">
      <div className="container mx-auto grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] gap-8 px-4 pb-8 pt-4 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pb-10">
        {/* Left: type */}
        <div className="relative isolate flex min-h-0 flex-col justify-center">

          <span className="atlas-eyebrow font-mono text-xs font-semibold uppercase tracking-widest text-tertiary-ink">
            {eyebrow}
          </span>

          <h1 className="mt-4 font-heading text-[clamp(2.6rem,11.5vw,5rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-foreground lg:text-[clamp(3rem,min(4.9vw,9vh),6rem)]">
            {lines.map((l, i) => (
              <React.Fragment key={l}>
                {i > 0 && " "}
                <Line delay={i * 0.05}>
                  <span className={i === lines.length - 1 ? "text-primary" : undefined}>{l}</span>
                </Line>
              </React.Fragment>
            ))}
          </h1>

          {/* Accent line in the display font, after the headline lands */}
          <p className="mt-3 sm:mt-4">
            <span className={`inline-block leading-tight text-tertiary-strong ${DISPLAY_FONT} text-[1.15rem] font-semibold sm:text-[1.4rem]`}>
              {note}
            </span>
          </p>

          <div className="mt-[clamp(1rem,3.5vh,2.5rem)] flex flex-col gap-5 sm:flex-row sm:items-center lg:flex-col lg:items-start 2xl:flex-row 2xl:items-center">
            {/* Blue stats block */}
            <dl
              // Sized by its content so "1,000+" never clips.
              className="atlas-enter grid w-full shrink-0 grid-cols-3 overflow-hidden rounded-2xl bg-primary text-white sm:w-auto"
            >
              {stats.map((s, i) => (
                <div key={s.label} className={`whitespace-nowrap px-4 py-3.5 sm:px-5 sm:py-4 ${i > 0 ? "border-l border-white/20" : ""}`}>
                  <dt className="font-heading text-[1.7rem] font-bold leading-none tracking-tight">{s.value}</dt>
                  <dd className="mt-2 font-mono text-[12px] font-semibold uppercase tracking-widest text-white">{s.label}</dd>
                </div>
              ))}
            </dl>

            {/* Copy + link */}
            <div className="flex flex-col justify-between gap-4">
              <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                {text}
              </p>
              <div>
                <Link href={link.href} className="group inline-flex items-center gap-2 font-heading text-base font-bold text-foreground">
                  {link.label}
                  <ArrowUpRight
                    className="h-5 w-5 text-tertiary-strong transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    strokeWidth={2.5}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right: photo fills the column height, wipes up on load */}
        <figure className="relative h-[60vw] max-h-[480px] min-h-0 overflow-hidden rounded-3xl bg-[var(--atlas-navy)] lg:h-auto lg:min-h-[420px] lg:max-h-none">
          <SmartImage src={image} alt={caption} fill preload fetchPriority="high" sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 to-transparent" />
          <figcaption className="absolute inset-x-5 bottom-5 flex items-center justify-between font-mono text-[12px] uppercase tracking-widest text-white">
            <span>{caption}</span>
            <span className="text-white/70">Atlas Global · USA</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
