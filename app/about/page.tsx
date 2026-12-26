import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
} from "@phosphor-icons/react/ssr";
import { SmartImage } from "@/components/ui/smart-image";
import { pageMeta } from "@/lib/seo";
import PageShell from "@/components/layout/page-shell";
import AboutHero from "@/components/sections/about-hero";
import CoreValues from "@/components/sections/core-values";
import TicketCta from "@/components/sections/ticket-cta";
import Team from "@/components/sections/team";
import { ScrollRevealText } from "@/components/sections/scroll-reveal-text";
import { getContent } from "@/lib/content";
import { iconFor } from "@/lib/icons";


export const metadata: Metadata = pageMeta({
  title: "About Atlas Global | Healthcare Conferences",
  description: "Learn about Atlas Global's international healthcare conferences, connecting clinicians, researchers and industry leaders through scientific exchange.",
  path: "/about",
});

// Sections hidden for now. Nothing is deleted: set back to `true` to show it again.
const SHOW = {
  passes: false, // "Share your work at Atlas Global" + the two ticket cards
  process: false, // "How the program is built" steps (repeats the story cards and core values)
};

export default async function AboutPage() {
  const { about: ABOUT, venue: VENUE, tickets: TICKETS } = await getContent();
  const { hero, story, values, team, process, city, passes } = ABOUT;
  const detail = (label: string) => VENUE.details.find((d) => d.label === label)?.value ?? "";
  const prices = TICKETS.map((t) => t.price).filter((p): p is number => typeof p === "number");
  const fromPrice = prices.length ? `$${Math.min(...prices)}` : undefined;

  return (
    <PageShell>
      {/* Hero: same language as the home hero (uppercase type, blue block, full-height photo) */}
      <AboutHero
        eyebrow={hero.eyebrow}
        lines={hero.lines}
        note={hero.note}
        text={hero.text}
        stats={VENUE.stats}
        image={story.banner}
        caption={hero.caption}
        link={hero.link}
      />

      {/* Story: one statement, three pillars */}
      <section id="story" className="w-full scroll-mt-24 py-16 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <span className="atlas-eyebrow font-mono text-xs font-semibold uppercase tracking-widest text-tertiary-ink">Our story</span>
            <h2 className="sr-only">{story.title}</h2>
            <ScrollRevealText
              segments={story.leadSegments}
              className="mt-5 font-heading text-[1.75rem] font-semibold leading-[1.35] tracking-tight text-foreground sm:text-4xl sm:leading-[1.3] md:text-5xl md:leading-[1.25]"
            />
          </div>

          <ol className="mx-auto mt-12 grid max-w-5xl gap-px overflow-hidden rounded-2xl border border-border bg-border md:mt-16 md:grid-cols-3">
            {story.pillars.map((p, i) => (
              <li key={p.title} className="bg-card p-6 sm:p-8">
                <span className="font-mono text-sm font-semibold text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-heading text-xl font-bold tracking-tight text-foreground">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Core values: hand-circled title, pen-written aside, numbered grid */}
      <CoreValues
        eyebrow={ABOUT.valuesIntro.eyebrow}
        intro={ABOUT.valuesIntro.text}
        note={ABOUT.valuesIntro.note}
        values={values}
      />

      {/* Team: marquee of framed portraits */}
      <Team members={team} />

      {/* Process: bordered steps, same grid language as the rest of the site */}
      {SHOW.process && (
      <section className="w-full py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              {process.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-balance text-muted-foreground sm:text-lg">
              Every presentation on the agenda goes through the same three steps.
            </p>
          </div>

          <ol className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-px border border-border bg-border md:grid-cols-3 rounded-2xl overflow-hidden">
            {process.steps.map((s, i) => (
              <li key={s.label} className="group relative bg-card p-6 transition-colors hover:bg-secondary/50 sm:p-8">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-tertiary transition-transform duration-300 group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-bold tracking-tight text-tertiary-strong">{String(i + 1).padStart(2, "0")}</span>
                  {i < process.steps.length - 1 && (
                    <ArrowRightIcon
                      aria-hidden
                      weight="bold"
                      size={20}
                      className="hidden text-muted-foreground/50 transition-colors group-hover:text-tertiary-strong md:block"
                    />
                  )}
                </div>
                <h3 className="mt-6 text-xl font-bold text-foreground">{s.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="mx-auto mt-6 flex max-w-6xl flex-col items-start justify-between gap-4 border border-border bg-secondary/60 px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-sm text-foreground sm:text-base">Have research or clinical work to share? Review the call for abstracts.</p>
            <Link
              href="/#cfp"
              className="atlas-btn inline-flex shrink-0"
            >
              Submit an abstract
              <ArrowRightIcon weight="bold" size={16} />
            </Link>
          </div>
        </div>
      </section>
      )}

      {/* Host country: photo + numbered list of reasons */}
      <section className="w-full py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl items-stretch gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
            {/* Photo with caption */}
            <figure className="relative min-h-[22rem] overflow-hidden rounded-3xl bg-secondary lg:min-h-full">
              <SmartImage src={city.image} alt="Conference stage prepared for a keynote presentation" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-foreground/85 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-white/80">Atlas Global · USA</span>
                <p className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">A place to connect.</p>
              </figcaption>
            </figure>

            {/* Title + reasons */}
            <div className="flex flex-col justify-center">
              <span className="atlas-eyebrow font-mono text-xs font-semibold uppercase tracking-widest text-tertiary-ink">Our host country</span>
              <h2 className="mt-4 font-heading text-[clamp(2.2rem,7vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-foreground">
                {city.title.replace(/\s*\S+\s*\S+$/, "")}{" "}
                <span className="text-primary">{city.title.match(/\S+\s*\S+$/)?.[0]}</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">{city.text}</p>

              <ol className="mt-8 border-t border-border">
                {city.facts.filter((f) => !f.title.includes("[") && !f.text.includes("[")).map((f, i) => {
                  const Icon = iconFor(f.icon);
                  return (
                    <li key={f.title} className="group flex gap-5 border-b border-border py-5">
                      <span className="w-8 shrink-0 pt-0.5 text-sm font-bold text-tertiary-strong">{String(i + 1).padStart(2, "0")}</span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-bold text-foreground">{f.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                      </div>
                      <Icon weight="duotone" size={26} className="hidden shrink-0 text-tertiary-strong/40 transition-colors group-hover:text-tertiary-strong sm:block" />
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA: headline + two ticket-shaped cards (hidden for now, see SHOW above) */}
      {SHOW.passes && (
        <TicketCta
          {...passes}
          meta={[
            { label: passes.eyebrow, value: detail("Dates") },
            { label: "Where", value: detail("City") },
            { label: "Format", value: detail("Format") },
          ]}
          fromPrice={fromPrice}
        />
      )}
    </PageShell>
  );
}
