import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowRight, ArrowUpRight, Baby, Brain, CalendarDays, HeartPulse, MapPin, Ribbon, Stethoscope, type LucideIcon } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { pageMeta } from "@/lib/seo";
import { collectionGraph } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/json-ld";
import PageShell from "@/components/layout/page-shell";
import CtaBanner from "@/components/sections/cta-banner";
import { getContent } from "@/lib/content";
import { groupConferences, groupId, type GroupIcon } from "@/lib/data/conference-pages";

const DESCRIPTION = "Medical and scientific research conferences from Atlas Global: the flagship Atlas Global Healthcare Summit in the United States and our international specialty conferences.";

export const metadata: Metadata = pageMeta({
  title: "Healthcare & Medical Conferences | Atlas Global",
  description: DESCRIPTION,
  path: "/conferences",
});

const ICONS: Record<GroupIcon, LucideIcon> = {
  stethoscope: Stethoscope,
  activity: Activity,
  brain: Brain,
  ribbon: Ribbon,
  baby: Baby,
  "heart-pulse": HeartPulse,
};

/**
 * /conferences: everything here comes from Sanity. The intro and flagship card from "Conference settings",
 * the cards from the published "Conference" documents (in their Sanity sort order).
 */
export default async function ConferencesPage() {
  const { conferences, conferenceSettings } = await getContent();
  const { intro, flagship } = conferenceSettings;
  const published = conferences.filter((c) => c.published);
  const groups = groupConferences(published);

  return (
    <PageShell>
      {/* Intro */}
      <section className="w-full pb-10 pt-10 md:pb-14 md:pt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
            <div>
              <p className="atlas-eyebrow font-mono text-xs font-semibold uppercase tracking-widest text-tertiary-ink">Atlas Global</p>
              <h1 className="mt-3 font-heading text-[clamp(2.5rem,7vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-foreground">
                {intro.title}
              </h1>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{intro.text}</p>
          </div>
        </div>
      </section>

      {/* Flagship */}
      <section className="w-full">
        <div className="container mx-auto px-4">
          <div className="grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="relative aspect-[16/10] bg-secondary lg:aspect-auto lg:min-h-[26rem]">
              <SmartImage src={flagship.image} alt={flagship.name} fill preload fetchPriority="high" sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
              <p className="atlas-eyebrow font-mono text-xs font-semibold uppercase tracking-widest text-tertiary-ink">{flagship.label}</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">{flagship.name}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">{flagship.summary}</p>
              <dl className="mt-6 grid gap-3 border-t border-border pt-6 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2.5 text-foreground">
                  <CalendarDays aria-hidden className="h-4 w-4 text-primary" />
                  <dt className="sr-only">Dates</dt>
                  <dd>{flagship.dates}</dd>
                </div>
                <div className="flex items-center gap-2.5 text-foreground">
                  <MapPin aria-hidden className="h-4 w-4 text-primary" />
                  <dt className="sr-only">City</dt>
                  <dd>{flagship.city}</dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={flagship.href} className="atlas-btn inline-flex">
                  View event <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
                <Link href="/#agenda" className="atlas-btn atlas-btn--outline inline-flex">
                  View agenda
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialty conferences */}
      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="atlas-eyebrow font-mono text-xs font-semibold uppercase tracking-widest text-tertiary-ink">Specialty conferences</p>
              <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-4xl md:text-5xl">
                Find your <span className="text-primary">field</span>
              </h2>
            </div>
            <p className="font-mono text-[12px] font-semibold uppercase tracking-widest text-muted-foreground">
              {published.length} {published.length === 1 ? "conference" : "conferences"} · Hybrid
            </p>
          </div>

          {/* Jump to a field */}
          <nav aria-label="Fields" className="mt-8 hidden flex-wrap gap-2 md:flex">
            {groups.map((g) => {
              const Icon = ICONS[g.icon] ?? Stethoscope;
              return (
                <a
                  key={g.title}
                  href={`#${groupId(g.title)}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon aria-hidden className="h-4 w-4 text-primary" />
                  {g.title}
                  <span className="text-muted-foreground">{g.items.length}</span>
                </a>
              );
            })}
          </nav>

          {groups.map((g) => {
            const GIcon = ICONS[g.icon] ?? Stethoscope;
            return (
              <div key={g.title} id={groupId(g.title)} className="mt-14 scroll-mt-28 first-of-type:mt-12">
                <h3 className="flex items-center gap-3 border-b border-border pb-4 font-heading text-2xl font-semibold text-foreground">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
                    <GIcon aria-hidden className="h-5 w-5" />
                  </span>
                  {g.title}
                  <span className="ml-auto hidden font-mono text-[12px] font-semibold uppercase tracking-widest text-muted-foreground sm:inline">
                    {g.items.length} {g.items.length === 1 ? "conference" : "conferences"}
                  </span>
                </h3>
                <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {g.items.map((c) => {
                    const Icon = ICONS[c.groupIcon] ?? Stethoscope;
                    return (
                      <li key={c.slug}>
                        {/* Each conference is its own site, so it opens in a new tab. */}
                        <Link
                          href={`/conferences/${c.slug}`}
                          target="_blank"
                          rel="noopener"
                          prefetch={false}
                          className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-200 hover:border-primary"
                        >
                          <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                            <SmartImage src={c.image} alt={c.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                          </div>
                          <div className="flex flex-1 flex-col p-6">
                            <p className="inline-flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-widest text-tertiary-ink">
                              <Icon aria-hidden className="h-4 w-4" />
                              {c.field}
                            </p>
                            <h4 className="mt-3 font-heading text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                              {c.name}
                            </h4>
                            <p className="mt-2 line-clamp-3 flex-1 text-base leading-relaxed text-muted-foreground">{c.tagline || c.about}</p>
                            <div className="mt-6 flex items-end justify-between gap-4 border-t border-border pt-4 text-sm">
                              <span className="text-muted-foreground">{[c.edition, c.dates, c.city].filter(Boolean).join(" · ")}</span>
                              <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary">
                                View <ArrowUpRight aria-hidden className="h-4 w-4" />
                                <span className="sr-only">(opens in a new tab)</span>
                              </span>
                            </div>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner
        id="notify"
        eyebrow="More conferences on the way"
        title="Don't see your field yet?"
        text="New specialty conferences open through the year. Tell us your field and we will let you know when its call for abstracts opens."
        primary={{ label: "Get notified", href: "/contact?topic=Something%20else" }}
        secondary={{ label: "Contact the team", href: "/contact" }}
      />
      <JsonLd
        data={collectionGraph({
          name: "Conferences",
          path: "/conferences",
          description: DESCRIPTION,
          items: published.map((c) => ({ name: c.name, path: `/conferences/${c.slug}` })),
          crumbs: [{ name: "Home", path: "/" }, { name: "Conferences", path: "/conferences" }],
        })}
      />
    </PageShell>
  );
}
