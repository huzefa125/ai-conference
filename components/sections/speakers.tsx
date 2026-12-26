"use client";

import * as React from "react";
import { clsx } from "clsx";
import { m } from "motion/react";
import { SmartImage } from "@/components/ui/smart-image";
import { UserIcon } from "@phosphor-icons/react";
import { type Speaker } from "@/lib/data/speakers";
import { useContent } from "@/components/providers/content-provider";

export interface SpeakersProps {
  id?: string;
  className?: string;
  speakers?: Speaker[];
  title?: string;
  subtitle?: string;
}

export default function Speakers({
  id = "speakers",
  className = "",
  speakers: speakersProp,
  title = "Speakers",
  subtitle = "Physicians, researchers, professors, clinicians and healthcare leaders. Speakers are announced here as they confirm.",
}: SpeakersProps) {
  const content = useContent();
  const speakers = speakersProp ?? content.speakers;
  return (
    <section id={id} className={clsx("w-full py-16 md:py-20", className)}>
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            {title}
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-balance text-muted-foreground">
            {subtitle}
          </p>
        </div>

        <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 2xl:gap-6 [&::-webkit-scrollbar]:hidden">
          {speakers.map((s, i) => (
            <SpeakerCard key={`${s.name}-${i}`} speaker={s} index={i} />
          ))}
        </div>

        <p className="atlas-note mt-8 text-center font-mono text-sm text-muted-foreground">
          Speaker placeholders shown. Confirmed speakers will be announced here.
        </p>
      </div>
    </section>
  );
}

function SpeakerCard({ speaker: s, index }: { speaker: Speaker; index: number }) {
  const { trackLabels: TRACK_LABELS } = useContent();
  return (
    <m.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.07 }}
      // Hover/focus: the 1px border lifts to Hyper Cobalt, the card rises slightly, the portrait warms to colour.
      tabIndex={0}
      className="group flex w-[72%] shrink-0 snap-center flex-col overflow-hidden rounded-2xl outline-none md:w-auto md:shrink border border-border bg-card shadow-[var(--shadow-subtle)] transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-primary focus-visible:-translate-y-1 focus-visible:border-primary focus-visible:shadow-[var(--shadow-hover)] hover:shadow-[var(--shadow-hover)] rounded-2xl"
    >
      {/* Photo */}
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        {s.photo ? (
          <SmartImage
            src={s.photo}
            alt={s.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 72vw"
            className="object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0 group-focus-visible:scale-105 group-focus-visible:grayscale-0"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground/40">
            <UserIcon weight="duotone" size={72} />
          </div>
        )}
        {s.keynote && (
          <span className="absolute left-0 top-3 bg-primary px-2.5 py-1 font-mono text-[12px] font-semibold uppercase tracking-widest text-primary-foreground">
            Keynote
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-lg font-bold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary group-focus-visible:text-primary sm:text-xl">
          {s.name}
        </h3>
        <p className="mt-1 font-mono text-sm leading-relaxed text-muted-foreground">
          {s.role}, {s.company}
        </p>
        {s.track && (
          <p className="mt-3 border-t border-border pt-3 font-mono text-[12px] font-semibold uppercase tracking-widest text-tertiary-ink">
            {TRACK_LABELS[s.track]}
          </p>
        )}
      </div>
    </m.article>
  );
}
