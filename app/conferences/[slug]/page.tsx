import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Activity,
  ArrowRight,
  Baby,
  Brain,
  ArrowUpRight,
  Check,
  UserRound,
  HeartPulse,
  Ribbon,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import PageShell from "@/components/layout/page-shell";
import Tone from "@/components/layout/tone";
import CtaBanner from "@/components/sections/cta-banner";
import Faq from "@/components/sections/faq";
import { getContent } from "@/lib/content";
import type { Conference, GroupIcon } from "@/lib/data/conference-pages";
import type { ConferenceSettings } from "@/lib/data/conference-settings";
import { ORGANIZER } from "@/lib/data/conference-common";

/*
 * Conference detail page, in the same design language as the home page (cobalt, cyan, obsidian,
 * bold uppercase headings, mono labels, hairline borders).
 *
 * One template for every conference: same sections, same order. `status` only changes a few words.
 * All content comes from Sanity (Conference documents + Conference settings), with lib/data as fallback.
 * Unknown facts (dates, city, fees, speakers) are never invented: they read "to be added/announced".
 */

/** Published conferences, in Sanity order. */
async function publishedConferences() {
  return (await getContent()).conferences.filter((c) => c.published);
}

export async function generateStaticParams() {
  return (await publishedConferences()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/conferences/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const c = (await publishedConferences()).find((x) => x.slug === slug);
  if (!c) return { title: `Conference not found | ${ORGANIZER}` };
  return pageMeta({ title: c.seo.title, description: c.seo.description, keywords: c.seo.keywords, path: `/conferences/${slug}`, image: c.image || undefined });
}

import { DISPLAY_FONT } from "@/components/ui/display-font";
const contactLink = (topic: string) => `/contact?topic=${encodeURIComponent(topic)}`;
const SUBMIT = contactLink("Posters and abstracts");
const REGISTER = contactLink("Tickets");
const NOTIFY = contactLink("Something else");

const ICONS: Record<GroupIcon, LucideIcon> = {
  stethoscope: Stethoscope,
  activity: Activity,
  brain: Brain,
  ribbon: Ribbon,
  baby: Baby,
  "heart-pulse": HeartPulse,
};

export default function ConferencePageRoute(props: PageProps<"/conferences/[slug]">) {
  return (
    <PageShell>
      <Suspense fallback={<div className="min-h-[70vh]" />}>
        <ConferenceContent params={props.params} />
      </Suspense>
    </PageShell>
  );
}

async function ConferenceContent({ params }: { params: PageProps<"/conferences/[slug]">["params"] }) {
  const { slug } = await params;
  const { conferences, conferenceSettings } = await getContent();
  const all = conferences.filter((x) => x.published);
  const c = all.find((x) => x.slug === slug);
  if (!c) notFound();
  const concluded = c.status === "concluded";

  return (
    <>
      <Hero c={c} group={c.group} icon={ICONS[c.groupIcon] ?? Stethoscope} concluded={concluded} />
      <ConferenceBody c={c} concluded={concluded} settings={conferenceSettings} all={all} />
      <EventSchema c={c} />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Conferences", path: "/conferences" }, { name: c.name, path: `/conferences/${c.slug}` }])} />
    </>
  );
}

/* Shared building blocks ---------------------------------------------------------------------------- */

function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: ReactNode; text?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="atlas-eyebrow font-mono text-[12px] font-semibold uppercase tracking-widest text-tertiary-ink">{eyebrow}</p>
      <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{text}</p>}
    </div>
  );
}

function Button({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "outline" }) {
  return (
    <Link
      href={href}
      className={
        variant === "primary"
          ? "atlas-btn inline-flex"
          : "atlas-btn atlas-btn--outline inline-flex"
      }
    >
      {children}
      {variant === "primary" && <ArrowRight aria-hidden className="h-4 w-4" />}
    </Link>
  );
}

/* Hero ---------------------------------------------------------------------------------------------- */

function Hero({ c, group, icon: Icon, concluded }: { c: Conference; group: string; icon: LucideIcon; concluded: boolean }) {
  const meta = [
    { label: "Status", value: concluded ? "Concluded" : "Abstracts open" },
    { label: concluded ? "Held" : "Dates", value: c.dates || (concluded ? "Dates to be added" : "To be announced") },
    { label: "Venue", value: c.city || (concluded ? "To be added" : "To be announced") },
    { label: "Format", value: "Hybrid" },
    { label: "Sessions", value: `${c.sessions.length} scientific sessions` },
  ];
  return (
    <section className="w-full">
      <div className="container mx-auto px-4">
        <nav aria-label="Breadcrumb" className="pt-6 font-mono text-[12px] font-semibold uppercase tracking-widest text-muted-foreground">
          <Link href="/conferences" className="hover:text-tertiary-strong">
            Conferences
          </Link>{" "}
          / <span className="text-tertiary-ink">{group}</span>
        </nav>

        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 py-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14 lg:py-12">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-widest text-tertiary-ink">
                <Icon aria-hidden className="h-4 w-4" />
                {c.field} · Hybrid conference
              </span>
            </div>

            <h1 className="mt-6 font-heading text-[clamp(2.3rem,6.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-foreground">
              {c.name}
            </h1>
            <p className={`${DISPLAY_FONT} mt-5 max-w-xl text-balance text-[1.15rem] font-semibold leading-[1.35] text-tertiary-strong sm:text-[1.35rem]`}>
              {c.tagline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={concluded ? NOTIFY : REGISTER}>{concluded ? "Get notified" : "Register"}</Button>
              <Button href="#programme" variant="outline">
                View programme
              </Button>
            </div>
          </div>

          <figure className="relative h-[60vw] max-h-[460px] overflow-hidden rounded-3xl bg-[var(--atlas-navy)] lg:h-[460px]">
            <SmartImage src={c.image} alt="Delegates at an Atlas conference session" fill preload fetchPriority="high" sizes="(min-width: 1024px) 43vw, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />
            <figcaption className="absolute inset-x-5 bottom-5 flex items-center justify-between font-mono text-[12px] uppercase tracking-widest text-white">
              <span>{concluded ? "Edition concluded" : "Abstract submissions open"}</span>
              <span className="text-white/70">{c.shortName}</span>
            </figcaption>
          </figure>
        </div>

        {/* Metadata strip, as on the home hero */}
        <dl className="grid grid-cols-2 border-y border-border sm:grid-cols-3 lg:grid-cols-5">
          {meta.map((m, i) => (
            <div
              key={m.label}
              className={`py-4 sm:px-5 ${i % 2 === 1 ? "border-l border-border pl-4" : ""} ${i >= 2 ? "border-t border-border" : ""} sm:border-t-0 sm:[&:not(:nth-child(3n+1))]:border-l lg:[&:not(:first-child)]:border-l lg:first:pl-0 ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`}
            >
              <dt className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-tertiary-ink">{m.label}</dt>
              <dd className="mt-1 font-heading text-base font-semibold text-foreground">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}


/* One template for every conference ----------------------------------------------------------------
 * Every page has the same sections in the same order; only the data changes. The status only swaps a
 * few words (badge, button labels, short notes), never the layout. */

function ConferenceBody({ c, concluded, settings, all }: { c: Conference; concluded: boolean; settings: ConferenceSettings; all: Conference[] }) {
  const { abstracts: ABSTRACTS, registration: REGISTRATION, faqs: FAQS } = settings;
  return (
    <>
      {/* 1. About + why attend */}
      <section id="about" className="w-full scroll-mt-24 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
            <h2 className="font-heading text-3xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-4xl lg:sticky lg:top-28 lg:self-start">About the conference</h2>
            <div>
              <p className="text-lg leading-relaxed text-foreground">{c.about}</p>

              <h3 className="mt-12 border-t border-border pt-8 font-heading text-xl font-semibold text-foreground">Why attend</h3>
              <ul className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                {c.whyAttend.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-base leading-relaxed text-muted-foreground">
                    <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scientific sessions */}
      <Tone tone="white">
        <Programme c={c} eyebrow="Scientific programme" title="Scientific sessions" />
      </Tone>

      {/* 3. Who should attend */}
      <section className="w-full py-16 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHead eyebrow="Who should attend" title="Built for your role" />
        </div>
        <div className="mt-10 space-y-4">
          <RoleMarquee roles={c.whoShouldAttend} />
          <RoleMarquee roles={[...c.whoShouldAttend].reverse()} reverse />
        </div>
      </section>

      {/* 4. Call for abstracts */}
      <Tone tone="white">
        <section id="abstracts" className="w-full scroll-mt-24 py-16 md:py-20">
          <div className="container mx-auto px-4">
            <SectionHead
              eyebrow="Call for abstracts"
              title="Submit your abstract"
              text={
                concluded
                  ? "The call for abstracts reopens with the next edition. Register your interest and we will tell you when it opens."
                  : ABSTRACTS.why
              }
            />
            <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {ABSTRACTS.categories.map((r) => (
                <li key={r.category} className="bg-card p-6">
                  <p className="font-heading text-lg font-semibold text-foreground">{r.category}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.format}</p>
                  <p className="mt-3 font-mono text-[12px] font-semibold uppercase tracking-widest text-tertiary-ink">{r.duration}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href={SUBMIT}>{concluded ? "Register interest" : "Submit abstract"}</Button>
            </div>
          </div>
        </section>
      </Tone>

      {/* 5. Registration */}
      <section id="registration" className="w-full scroll-mt-24 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <SectionHead
            eyebrow="Registration"
            title="Registration"
            text={
              concluded
                ? "Fees and deadlines for the next edition are announced with its programme."
                : "Fees and deadlines are announced with the programme."
            }
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2">
            {[
              { title: "In person", items: REGISTRATION.inPerson },
              { title: "Virtual", items: REGISTRATION.virtual },
            ].map((blk) => (
              <div key={blk.title} className="bg-card p-7">
                <h3 className="font-heading text-xl font-semibold text-foreground">{blk.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {blk.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-base text-foreground">
                      <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-tertiary-strong" strokeWidth={2.5} />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Button href={concluded ? NOTIFY : REGISTER}>{concluded ? "Get notified" : "Register"}</Button>
          </div>
        </div>
      </section>

      {/* 6. FAQ: the same component and layout as the home page, with this conference's questions */}
      <Tone tone="white">
        <Faq id="faq" items={FAQS} className="scroll-mt-24" />
      </Tone>

      {/* 7. Other conferences */}
      <RelatedConferences current={c} all={all} />

      {/* 8. Closing call to action */}
      <CtaBanner
        id="register"
        eyebrow={`${c.field} · ${concluded ? "Next edition" : c.dates || "Dates to be announced"}`}
        title={concluded ? "Be part of the next edition" : `Present your work at the ${c.name}`}
        text={
          concluded
            ? "Leave your details and we will tell you when dates, venue and the call for abstracts are announced."
            : "Submit an abstract or register your place, in person or online."
        }
        primary={concluded ? { label: "Get notified", href: NOTIFY } : { label: "Register", href: REGISTER }}
        secondary={{ label: "Submit abstract", href: SUBMIT }}
      />
    </>
  );
}

/* Roles marquee --------------------------------------------------------------------------------------- */

function RoleMarquee({ roles, reverse = false }: { roles: string[]; reverse?: boolean }) {
  // Repeat short lists so one copy is always wider than the screen, then double it for a seamless loop.
  const base = roles.length ? Array.from({ length: Math.ceil(12 / roles.length) }, () => roles).flat() : [];
  return (
    <div className="overflow-hidden [-webkit-mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      <ul
        className={`flex w-max animate-marquee [animation-duration:50s] hover:[animation-play-state:paused] motion-reduce:animate-none ${reverse ? "[animation-direction:reverse]" : ""}`}
      >
        {[...base, ...base].map((r, i) => (
          <li
            key={i}
            aria-hidden={i >= base.length || undefined}
            className="mr-3 flex shrink-0 items-center gap-3 rounded-full border border-border bg-card py-3 pl-3 pr-6 text-base font-medium text-foreground"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-primary/10 text-primary">
              <UserRound aria-hidden className="h-4 w-4" />
            </span>
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Interlinking: other conferences (both modes) ------------------------------------------------------ */

function RelatedConferences({ current, all }: { current: Conference; all: Conference[] }) {
  // Same field group first, then the rest; three cards at most.
  const others = all
    .filter((x) => x.slug !== current.slug)
    .sort((x, y) => Number(y.group === current.group) - Number(x.group === current.group))
    .slice(0, 3);
  if (!others.length) return null;
  return (
    <section aria-labelledby="related-heading" className="w-full py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="atlas-eyebrow font-mono text-[12px] font-semibold uppercase tracking-widest text-tertiary-ink">Explore more</p>
            <h2 id="related-heading" className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-4xl">
              Other conferences
            </h2>
          </div>
          <Link href="/conferences" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-tertiary-strong">
            All conferences
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => {
            const OIcon = ICONS[o.groupIcon] ?? Stethoscope;
            return (
              <li key={o.slug}>
                <Link
                  href={`/conferences/${o.slug}`}
                  className="group flex h-full flex-col border border-border bg-card p-6 transition-[border-color,translate,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[var(--shadow-hover)] sm:p-8 rounded-2xl"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-widest text-tertiary-ink">
                      <OIcon aria-hidden className="h-4 w-4" />
                      {o.field}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-2xl">{o.name}</h3>
                  <p className="mt-2 flex-1 text-base leading-relaxed text-muted-foreground">{o.tagline}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    View conference
                    <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* Programme (both modes) ---------------------------------------------------------------------------- */

function Programme({ c, eyebrow, title }: { c: Conference; eyebrow: string; title: string }) {
  return (
    <section id="programme" className="w-full scroll-mt-24 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <SectionHead eyebrow={eyebrow} title={title} />
        <ol className="mt-10 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3 rounded-2xl overflow-hidden">
          {c.sessions.map((s, i) => (
            <li key={s.title} className="group relative flex gap-4 bg-card p-6">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-tertiary transition-transform duration-300 group-hover:scale-x-100" />
              <span className="font-mono text-sm font-semibold text-tertiary-ink">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <p className="font-heading text-lg font-bold leading-snug text-foreground">{s.title}</p>
                {s.text && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.text}</p>}
              </div>
            </li>
          ))}
          {/* Fill the last row so the grid has no grey hole */}
          {c.sessions.length % 3 !== 0 && (
            <li aria-hidden className="hidden bg-card lg:block" style={{ gridColumn: `span ${3 - (c.sessions.length % 3)}` }} />
          )}
        </ol>
      </div>
    </section>
  );
}

/* Structured data ----------------------------------------------------------------------------------- */

function EventSchema({ c }: { c: Conference }) {
  // Event rich results need a start date and a place. Nothing is invented: until the data has
  // dates and a city, no Event markup is output.
  if (!c.dates || !c.city) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: c.name,
    description: c.seo.description,
    startDate: c.dates,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
    location: { "@type": "Place", name: c.city, address: c.city },
    organizer: { "@type": "Organization", name: ORGANIZER },
  };
  return <JsonLd data={data} />;
}
