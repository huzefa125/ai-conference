import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Download, Mail, MapPin, MessageCircle, Phone, Play } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { cn } from "@/lib/utils";
import { ORGANIZER } from "@/lib/data/conference-common";
import type { Conference } from "@/lib/data/conference-pages";
import type { ConferenceSettings } from "@/lib/data/conference-settings";
import type { SiteSectionId } from "@/lib/data/conference-site";
import { SiteMobileNav } from "./mobile-nav";
import { navLinks, sectionLabel, statsOf, themeStyle, visibleSections, withDesign, youtubeId, type SiteConference } from "./theme";

/*
 * A conference rendered as its own website (opened in a new tab), with no Atlas navbar or footer.
 * Design: the shared "Conference settings → Design" plus the conference's own overrides. Content: the
 * conference's Sanity document; abstracts, registration and FAQ text come from Conference settings.
 *
 * Style rules: plain section headings, hairline rows and tables instead of icon cards, one accent colour,
 * no gradients or floating badges. Unknown facts read "To be announced".
 */

const contactLink = (topic: string) => `/contact?topic=${encodeURIComponent(topic)}`;
const SUBMIT = contactLink("Posters and abstracts");
const REGISTER = contactLink("Tickets");
const NOTIFY = contactLink("Something else");
const TBA = "To be announced";

type NavLink = { href: string; label: string };
type Ctx = { c: SiteConference; s: ConferenceSettings; concluded: boolean; cta: NavLink };

const W = "mx-auto w-full max-w-6xl px-5 sm:px-6";
const heading = { fontFamily: "var(--font-heading)" };
const radius = "rounded-[var(--cs-radius)]";
const btnRadius = "rounded-[var(--cs-btn-radius)]";

export function ConferenceSite({ conference, settings }: { conference: Conference; settings: ConferenceSettings }) {
  const c = withDesign(conference, settings);
  const concluded = c.status === "concluded";
  const cta = {
    label: c.cta?.label || (concluded ? "Get notified" : "Register"),
    href: c.cta?.href || (concluded ? NOTIFY : REGISTER),
  };
  const ctx: Ctx = { c, s: settings, concluded, cta };
  const sections = visibleSections(c, settings);
  const links = navLinks(c, settings);

  return (
    <div style={themeStyle(c.theme)} className="min-h-screen bg-background text-foreground antialiased selection:bg-primary selection:text-primary-foreground">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      <TopBar c={c} />
      <Header ctx={ctx} links={links} />
      <main id="main">
        <Hero ctx={ctx} first={sections[0] ? `#${sections[0]}` : "#footer"} />
        {sections.map((id, i) => (
          <Section key={id} id={id} ctx={ctx} tinted={i % 2 === 1} />
        ))}
      </main>
      <Footer ctx={ctx} links={links} />
      {c.footer.whatsapp && (
        <a
          href={`https://wa.me/${c.footer.whatsapp.replace(/[^\d]/g, "")}`}
          target="_blank"
          rel="noopener"
          className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105"
        >
          <MessageCircle aria-hidden className="h-7 w-7" />
          <span className="sr-only">Chat on WhatsApp (opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}

/* Building blocks --------------------------------------------------------------------------------------- */

function Btn({ href, children, variant = "primary", external = false, className }: { href: string; children: ReactNode; variant?: "primary" | "outline" | "light"; external?: boolean; className?: string }) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold transition-colors duration-200",
    btnRadius,
    variant === "primary" && "bg-primary text-primary-foreground hover:bg-[color-mix(in_srgb,var(--primary)_88%,black)]",
    variant === "outline" && "border border-current/25 hover:border-current/60",
    variant === "light" && "bg-[var(--cs-on-dark)] text-[var(--cs-dark)] hover:opacity-90",
    className,
  );
  if (href.startsWith("/") && !external) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
      {children}
    </a>
  );
}

/** Plain section heading: title, optional line of text, optional link on the right. */
function Head({ title, text, aside, center = false }: { title: string; text?: string; aside?: ReactNode; center?: boolean }) {
  return (
    <div className={cn("flex flex-col gap-4 self-start sm:flex-row sm:items-end sm:justify-between", center && "items-center self-auto text-center sm:flex-col sm:items-center")}>
      <div className={cn("max-w-2xl", center && "mx-auto")}>
        <h2 className="text-[1.75rem] font-semibold leading-tight tracking-tight text-foreground md:text-[2.125rem]" style={heading}>
          {title}
        </h2>
        {text && <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-[17px]">{text}</p>}
      </div>
      {aside}
    </div>
  );
}

/** The first `limit` items, then a "View all" toggle that reveals the rest (no script). */
function ViewAll<T>({ items, limit, className, noun, children }: { items: T[]; limit: number; className: string; noun: string; children: (item: T, i: number) => ReactNode }) {
  const rest = items.slice(limit);
  return (
    <>
      <ul className={className}>{items.slice(0, limit).map(children)}</ul>
      {rest.length > 0 && (
        <details className="group/all">
          <summary
            className={cn(
              "mx-auto mt-8 flex w-max cursor-pointer list-none items-center gap-2 border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary [&::-webkit-details-marker]:hidden",
              btnRadius,
            )}
          >
            <span className="group-open/all:hidden">
              View all {items.length} {noun}
            </span>
            <span className="hidden group-open/all:inline">Show fewer</span>
            <ChevronDown aria-hidden className="h-4 w-4 transition-transform group-open/all:rotate-180" />
          </summary>
          <ul className={cn(className, "mt-6")}>{rest.map((x, i) => children(x, i + limit))}</ul>
        </details>
      )}
    </>
  );
}

const isTba = (v: string) => !v || v === TBA;
const badge = ({ c, concluded }: Ctx) =>
  [c.edition || (concluded ? "Past edition" : `${c.field} conference`), c.year ? String(c.year) : "", concluded && c.edition ? "Concluded" : ""].filter(Boolean).join(" · ");

/* Top bar and header ---------------------------------------------------------------------------------- */

function TopBar({ c }: { c: SiteConference }) {
  const note = c.announcement || (/hybrid/i.test(c.format) ? "Hybrid event · Attend in person or join online" : "");
  if (!note && !c.footer.email) return null;
  return (
    <div className="bg-[var(--cs-dark)] text-[13px] text-[var(--cs-on-dark)]">
      <div className={cn(W, "flex h-9 items-center justify-between gap-4")}>
        <p className="truncate opacity-90">{note}</p>
        <div className="hidden items-center gap-5 opacity-80 sm:flex">
          {c.footer.email && (
            <a href={`mailto:${c.footer.email}`} className="inline-flex items-center gap-1.5 hover:opacity-100 hover:underline">
              <Mail aria-hidden className="h-3.5 w-3.5" /> {c.footer.email}
            </a>
          )}
          {c.footer.phone && (
            <a href={`tel:${c.footer.phone.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-1.5 hover:underline">
              <Phone aria-hidden className="h-3.5 w-3.5" /> {c.footer.phone}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function Brand({ c }: { c: SiteConference }) {
  if (c.logo) {
    return (
      <a href="#main" className="relative block h-11 w-44 shrink-0">
        <SmartImage src={c.logo} alt={c.name} fill sizes="176px" className="object-contain object-left" />
      </a>
    );
  }
  return (
    <a href="#main" className="flex min-w-0 items-center gap-3">
      <span className={cn("grid h-10 w-10 shrink-0 place-items-center bg-primary text-sm font-bold text-primary-foreground", btnRadius)} style={heading}>
        {initials(c.shortName || c.name)}
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block truncate text-[15px] font-semibold" style={heading}>
          {c.shortName || c.name}
        </span>
        <span className="block truncate text-xs opacity-65">{[c.edition, c.year || ""].filter(Boolean).join(" · ") || c.field}</span>
      </span>
    </a>
  );
}

const initials = (s: string) =>
  s
    .replace(/&/g, " ")
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

/** Links shown in the bar; the rest go under "More" so long menus never wrap. */
const VISIBLE_LINKS = 5;

function DesktopLinks({ links }: { links: NavLink[] }) {
  const shown = links.length > VISIBLE_LINKS + 1 ? links.slice(0, VISIBLE_LINKS) : links;
  const more = links.slice(shown.length);
  const cls = "px-3 py-2 text-[15px] font-medium opacity-80 transition-opacity hover:opacity-100";
  return (
    <nav aria-label="Conference" className="hidden lg:block">
      <ul className="flex items-center">
        {shown.map((l) => (
          <li key={l.href}>
            <a href={l.href} className={cls}>
              {l.label}
            </a>
          </li>
        ))}
        {more.length > 0 && (
          // Opens on hover and on keyboard focus; no script needed.
          <li className="group/more relative">
            <button type="button" aria-haspopup="true" className={cn(cls, "inline-flex items-center gap-1")}>
              More <ChevronDown aria-hidden className="h-4 w-4 transition-transform group-focus-within/more:rotate-180 group-hover/more:rotate-180" />
            </button>
            <div className="invisible absolute right-0 top-full z-50 pt-2 opacity-0 transition-[opacity,visibility] duration-150 group-focus-within/more:visible group-focus-within/more:opacity-100 group-hover/more:visible group-hover/more:opacity-100">
              <ul className={cn("w-56 border border-border bg-background p-1.5 text-foreground shadow-lg", radius)}>
                {more.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className={cn("block px-3 py-2 text-[15px] hover:bg-secondary", btnRadius)}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        )}
      </ul>
    </nav>
  );
}

function Header({ ctx, links }: { ctx: Ctx; links: NavLink[] }) {
  const { c, cta, concluded } = ctx;
  const variant = c.layout.header;
  const dark = variant === "dark";
  const actions = (
    <div className="flex items-center gap-2">
      {!concluded && (
        <Btn href={SUBMIT} variant="outline" className="hidden xl:inline-flex">
          Submit abstract
        </Btn>
      )}
      <Btn href={cta.href} className="hidden md:inline-flex">
        {cta.label}
      </Btn>
      <SiteMobileNav links={links} cta={cta} />
    </div>
  );

  if (variant === "centered") {
    return (
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className={cn(W, "flex items-center justify-between gap-4 py-4 lg:flex-col lg:gap-3")}>
          <Brand c={c} />
          <div className="flex items-center gap-4 lg:w-full lg:justify-center">
            <DesktopLinks links={links} />
            {actions}
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={cn("sticky top-0 z-40", dark ? "bg-[var(--cs-dark)] text-[var(--cs-on-dark)]" : "border-b border-border bg-background/95 backdrop-blur")}>
      <div className={cn(W, "flex h-[72px] items-center justify-between gap-6")}>
        <Brand c={c} />
        <div className="flex items-center gap-3">
          <DesktopLinks links={links} />
          {actions}
        </div>
      </div>
    </header>
  );
}

/* Hero ------------------------------------------------------------------------------------------------ */

function Facts({ ctx, inverted = false }: { ctx: Ctx; inverted?: boolean }) {
  const { c, concluded } = ctx;
  const items = [
    { label: concluded ? "Held on" : "Dates", value: c.dates || TBA },
    { label: "Venue", value: c.city || TBA },
    { label: "Format", value: c.format.split(":")[0] || TBA },
  ];
  return (
    <dl className={cn("grid grid-cols-3 border-y", inverted ? "border-white/20" : "border-border")}>
      {items.map((f, i) => (
        <div key={f.label} className={cn("py-4", i > 0 && "border-l pl-4 sm:pl-6", inverted ? "border-white/20" : "border-border")}>
          <dt className={cn("text-[13px]", inverted ? "opacity-70" : "text-muted-foreground")}>{f.label}</dt>
          <dd className={cn("mt-1 text-[15px] font-semibold leading-snug", isTba(f.value) && "opacity-60")}>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function HeroButtons({ ctx, first, inverted = false }: { ctx: Ctx; first: string; inverted?: boolean }) {
  const { concluded, cta } = ctx;
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {concluded ? (
        <>
          <Btn href={first} variant={inverted ? "light" : "primary"}>
            Explore the recap <ArrowDown aria-hidden className="h-4 w-4" />
          </Btn>
          <Btn href={cta.href} variant="outline">
            {cta.label}
          </Btn>
        </>
      ) : (
        <>
          <Btn href={cta.href} variant={inverted ? "light" : "primary"}>
            {cta.label} <ArrowRight aria-hidden className="h-4 w-4" />
          </Btn>
          <Btn href={SUBMIT} variant="outline">
            Submit abstract
          </Btn>
        </>
      )}
    </div>
  );
}

function Hero({ ctx, first }: { ctx: Ctx; first: string }) {
  const { c } = ctx;
  const alt = `${c.name}${c.city ? `, ${c.city}` : ""}`;
  const title = (cls: string) => (
    <h1 className={`text-balance font-semibold tracking-tight ${cls} leading-[1.08]`} style={heading}>
      {c.name}
    </h1>
  );

  if (c.layout.hero === "fullbleed") {
    return (
      <section className="relative isolate overflow-hidden bg-[var(--cs-dark)] text-[var(--cs-on-dark)]">
        <SmartImage src={c.image} alt="" fill preload fetchPriority="high" sizes="100vw" className="-z-20 object-cover opacity-40" />
        <div className={cn(W, "py-20 md:py-28")}>
          <p className="text-sm font-semibold opacity-85">{badge(ctx)}</p>
          {title("mt-4 max-w-4xl text-[clamp(2.25rem,5vw,3.75rem)]")}
          {c.tagline && <p className="mt-5 max-w-2xl text-lg leading-relaxed opacity-85">{c.tagline}</p>}
          <div className="mt-10 max-w-3xl">
            <Facts ctx={ctx} inverted />
          </div>
          <HeroButtons ctx={ctx} first={first} inverted />
        </div>
      </section>
    );
  }

  if (c.layout.hero === "centered") {
    return (
      <section className="border-b border-border bg-background">
        <div className={cn(W, "pt-16 text-center md:pt-20")}>
          <p className="text-sm font-semibold text-primary">{badge(ctx)}</p>
          {title("mx-auto mt-4 max-w-4xl text-[clamp(2.25rem,5vw,3.75rem)] text-foreground")}
          {c.tagline && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{c.tagline}</p>}
          <div className="mx-auto mt-10 max-w-3xl text-left">
            <Facts ctx={ctx} />
          </div>
          <div className="flex justify-center">
            <HeroButtons ctx={ctx} first={first} />
          </div>
        </div>
        <div className={cn(W, "pb-16 pt-12 md:pb-20")}>
          <div className={cn("relative aspect-[16/9] overflow-hidden bg-secondary md:aspect-[21/8]", radius)}>
            <SmartImage src={c.image} alt={alt} fill preload fetchPriority="high" sizes="(min-width: 1152px) 1104px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
    );
  }

  // split (default)
  return (
    <section className="border-b border-border bg-background">
      <div className={cn(W, "grid grid-cols-[minmax(0,1fr)] items-center gap-12 py-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:py-20")}>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-primary">{badge(ctx)}</p>
          {title("mt-4 text-[clamp(2.1rem,4.4vw,3.4rem)] text-foreground")}
          {c.tagline && <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{c.tagline}</p>}
          <div className="mt-9">
            <Facts ctx={ctx} />
          </div>
          <HeroButtons ctx={ctx} first={first} />
        </div>
        <div className={cn("relative aspect-[4/3] overflow-hidden bg-secondary", radius)}>
          <SmartImage src={c.image} alt={alt} fill preload fetchPriority="high" sizes="(min-width: 1024px) 44vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

/* Sections -------------------------------------------------------------------------------------------- */

function Section({ id, ctx, tinted }: { id: SiteSectionId; ctx: Ctx; tinted: boolean }) {
  const label = sectionLabel(ctx.c, id);

  if (id === "stats") {
    const stats = statsOf(ctx.c, ctx.s);
    return (
      <section id="stats" aria-label={label} className="scroll-mt-28 border-b border-border">
        <dl className={cn(W, "grid grid-cols-2 md:grid-cols-4")}>
          {stats.map((s, i) => (
            <div key={`${s.value}-${s.label}`} className={cn("py-8 md:py-10", i % 2 === 1 && "border-l border-border pl-5", i >= 2 && "border-t border-border md:border-t-0", i > 0 && "md:border-l md:pl-6")}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block text-3xl font-semibold tracking-tight text-foreground md:text-4xl" style={heading}>
                  {s.value}
                </span>
                <span aria-hidden className="mt-1 block text-sm text-muted-foreground">
                  {s.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    );
  }

  if (id === "next") {
    const n = ctx.c.nextEdition;
    return (
      <section id="next" aria-label={label} className="scroll-mt-28 bg-[var(--cs-dark)] text-[var(--cs-on-dark)]">
        <div className={cn(W, "flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center")}>
          <div>
            <p className="text-sm font-semibold opacity-75">{label}</p>
            <p className="mt-2 text-3xl font-semibold leading-tight" style={heading}>
              {n.title || ctx.c.name}
            </p>
            {(n.dates || n.city) && <p className="mt-2 opacity-80">{[n.dates, n.city].filter(Boolean).join(" · ")}</p>}
          </div>
          {n.url && (
            <Btn href={n.url} variant="light" external={!n.url.startsWith("/")}>
              Visit the next edition <ArrowUpRight aria-hidden className="h-4 w-4" />
            </Btn>
          )}
        </div>
      </section>
    );
  }

  return (
    <section id={id} className={cn("scroll-mt-28 py-16 md:py-20", tinted ? "bg-secondary" : "bg-background")}>
      <div className={W}>{body(id, ctx, label)}</div>
    </section>
  );
}

/** A two-column row list with hairlines, used for dates, awards, committee and the like. */
const rows = "divide-y divide-border border-y border-border";

function body(id: Exclude<SiteSectionId, "stats" | "next">, ctx: Ctx, label: string): ReactNode {
  const { c, s, concluded, cta } = ctx;
  switch (id) {
    case "about":
      return (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Head title={c.aboutTitle || "About the conference"} />
          <p className="text-lg leading-[1.75] text-foreground/90">{c.about}</p>
        </div>
      );

    case "welcome": {
      const w = c.welcome;
      return (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <Head title={w.title || (label !== "Welcome" ? label : "Welcome message")} />
            {w.photo && (
              <div className={cn("relative mt-8 aspect-[4/5] max-w-xs overflow-hidden bg-secondary", radius)}>
                <SmartImage src={w.photo} alt={w.name} fill sizes="320px" className="object-cover" />
              </div>
            )}
          </div>
          <div>
            <div className="space-y-4 text-lg leading-[1.75] text-foreground/90">
              {w.message.split(/\n\s*\n/).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {w.name && (
              <p className="mt-8 border-l-2 border-primary pl-4">
                <span className="block font-semibold text-foreground">{w.name}</span>
                {w.role && <span className="block text-sm text-muted-foreground">{w.role}</span>}
              </p>
            )}
          </div>
        </div>
      );
    }

    case "dates":
      return (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Head title="Important dates" text="Deadlines for abstracts and registration. Dates are confirmed with the programme." />
          <dl className={rows}>
            {c.importantDates.map((d, i) => (
              <div key={`${d.label}-${i}`} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-[15px] text-foreground">{d.label}</dt>
                <dd className={cn("shrink-0 text-right text-[15px] font-semibold", isTba(d.date) ? "text-muted-foreground" : "text-primary")}>{d.date || TBA}</dd>
              </div>
            ))}
          </dl>
        </div>
      );

    case "downloads":
      return (
        <>
          <Head title={label} />
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.downloads
              .filter((d) => d.url)
              .map((d) => (
                <li key={d.url}>
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noopener"
                    className={cn("group flex h-full items-center gap-5 border border-border bg-background p-4 transition-colors hover:border-primary", radius)}
                  >
                    {d.cover && (
                      <span className="relative block aspect-[3/4] w-16 shrink-0 overflow-hidden rounded-sm bg-secondary shadow-sm">
                        <SmartImage src={d.cover} alt="" fill sizes="64px" className="object-cover" />
                      </span>
                    )}
                    <span className="flex flex-1 items-center justify-between gap-4 font-semibold text-foreground group-hover:text-primary">
                      {d.label || "Download"}
                      <Download aria-hidden className="h-5 w-5 shrink-0" />
                    </span>
                  </a>
                </li>
              ))}
          </ul>
        </>
      );

    case "program": {
      const days = [...new Set(c.program.map((x) => x.day || "Programme"))];
      return (
        <>
          <Head
            title="Scientific programme"
            text={concluded ? "The sessions presented at this edition." : "The programme is confirmed after abstract review. Speakers are added as they are confirmed."}
          />
          <div className={cn("mt-10 grid grid-cols-1 gap-x-10 gap-y-10", days.length > 1 && "lg:grid-cols-3")}>
            {days.map((day) => (
              <div key={day}>
                <h3 className="border-b-2 border-primary pb-3 text-base font-semibold text-foreground">{day}</h3>
                <ol className="divide-y divide-border">
                  {c.program
                    .filter((x) => (x.day || "Programme") === day)
                    .map((x, i) => (
                      <li key={`${x.title}-${i}`} className="flex gap-4 py-4">
                        {x.time && <span className="w-14 shrink-0 pt-0.5 text-sm tabular-nums text-muted-foreground">{x.time}</span>}
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-primary">{[x.kind, x.mode].filter(Boolean).join(" · ")}</p>
                          <p className="mt-1 text-[15px] font-semibold leading-snug text-foreground">{x.title}</p>
                          {(x.presenter || x.affiliation) && (
                            <p className="mt-1 text-sm text-muted-foreground">{[x.presenter, [x.affiliation, x.country].filter(Boolean).join(", ")].filter(Boolean).join(" · ")}</p>
                          )}
                        </div>
                      </li>
                    ))}
                </ol>
              </div>
            ))}
          </div>
        </>
      );
    }

    case "sessions":
      return (
        <>
          <Head title="Scientific sessions" text={`${c.sessions.length} tracks for oral and poster presentations. Submit your abstract to the session that fits your work.`} />
          <ol className="mt-10 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {c.sessions.map((x, i) => (
              <li key={x.title} className="flex gap-4 border-t border-border py-5">
                <span className="w-6 shrink-0 text-sm tabular-nums text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <p className="font-semibold leading-snug text-foreground">{x.title}</p>
                  {x.text && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{x.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        </>
      );

    case "speakers":
      return (
        <>
          <Head title={label === "Speakers" ? "Speakers" : label} text={concluded ? undefined : "Keynote and invited speakers are added as they confirm."} />
          <ViewAll items={c.speakers} limit={8} noun="speakers" className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {(p, i) => (
              <li key={`${p.name}-${i}`}>
                <div className={cn("relative aspect-square overflow-hidden bg-secondary", radius)}>
                  {p.photo && <SmartImage src={p.photo} alt={p.name} fill sizes="(min-width: 1024px) 270px, (min-width: 768px) 30vw, 46vw" className="object-cover" />}
                </div>
                <p className="mt-3 font-semibold leading-snug text-foreground">{p.name}</p>
                {p.role && <p className="mt-0.5 text-sm text-primary">{p.role}</p>}
                {(p.affiliation || p.country) && <p className="mt-0.5 text-sm text-muted-foreground">{[p.affiliation, p.country].filter(Boolean).join(", ")}</p>}
              </li>
            )}
          </ViewAll>
        </>
      );

    case "committee":
      return (
        <>
          <Head title="Scientific committee" text="Reviews abstracts, shapes the programme and judges the awards." />
          <ViewAll items={c.committee} limit={9} noun="members" className="mt-10 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {(p, i) => (
              <li key={`${p.name}-${p.role}-${i}`} className="flex items-center gap-4 border-t border-border py-5">
                {p.photo && (
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-secondary">
                    <SmartImage src={p.photo} alt={p.name} fill sizes="56px" className="object-cover" />
                  </span>
                )}
                <div className="min-w-0">
                  {p.role && <p className="text-xs font-semibold text-primary">{p.role}</p>}
                  <p className={cn("mt-0.5 font-semibold text-foreground", isTba(p.name) && "text-muted-foreground")}>{p.name || TBA}</p>
                  {(p.affiliation || p.country) && <p className="mt-0.5 text-sm text-muted-foreground">{[p.affiliation, p.country].filter(Boolean).join(", ")}</p>}
                </div>
              </li>
            )}
          </ViewAll>
        </>
      );

    case "whyAttend":
      return (
        <>
          <Head title={concluded ? "What delegates took home" : "Why attend"} />
          <ol className="mt-10 grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {c.whyAttend.map((w, i) => (
              <li key={w} className="flex gap-4 border-t border-border py-5">
                <span className="w-6 shrink-0 font-semibold tabular-nums text-primary">{i + 1}</span>
                <span className="leading-relaxed text-foreground">{w}</span>
              </li>
            ))}
          </ol>
        </>
      );

    case "audience":
      return (
        <>
          <Head title="Who should attend" />
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {c.whoShouldAttend.map((r) => (
              <li key={r} className={cn("border border-border bg-background px-4 py-2 text-[15px] text-foreground", btnRadius)}>
                {r}
              </li>
            ))}
          </ul>
        </>
      );

    case "abstracts":
      return (
        <>
          <Head
            title="Call for abstracts"
            text={concluded ? "The call for abstracts reopens with the next edition." : s.abstracts.why}
            aside={<Btn href={SUBMIT}>{concluded ? "Register interest" : "Submit abstract"}</Btn>}
          />
          <div className={cn("mt-10 overflow-x-auto border border-border bg-background", radius)}>
            <table className="w-full min-w-[560px] text-left text-[15px]">
              <thead className="bg-secondary text-sm text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-medium">Presentation</th>
                  <th className="px-5 py-3 font-medium">Format</th>
                  <th className="px-5 py-3 font-medium">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {s.abstracts.categories.map((r) => (
                  <tr key={r.category}>
                    <td className="px-5 py-4 font-semibold text-foreground">{r.category}</td>
                    <td className="px-5 py-4 text-muted-foreground">{r.format}</td>
                    <td className="px-5 py-4 tabular-nums text-foreground">{r.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {(s.abstracts.guidelines?.length > 0 || s.abstracts.review?.length > 0) && (
            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
              {s.abstracts.guidelines?.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Abstract guidelines</h3>
                  <ul className="mt-4 space-y-3">
                    {s.abstracts.guidelines.map((g) => (
                      <li key={g} className="flex gap-3 text-[15px] leading-relaxed text-foreground/90">
                        <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {s.abstracts.review?.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Review process</h3>
                  <ol className="mt-4 space-y-4">
                    {s.abstracts.review.map((r, i) => (
                      <li key={r} className="flex gap-4 text-[15px] leading-relaxed text-foreground/90">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">{i + 1}</span>
                        <span className="pt-0.5">{r}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}
        </>
      );

    case "awards":
      return (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Head title="Awards" text="Presented at the closing ceremony. Winners are chosen by the Scientific Committee." />
          <ul className={rows}>
            {c.awards.map((a) => (
              <li key={a.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                <span className="font-semibold text-foreground">{a.title}</span>
                {a.text && <span className="text-sm text-muted-foreground sm:text-right">{a.text}</span>}
              </li>
            ))}
          </ul>
        </div>
      );

    case "pricing":
      return (
        <>
          <Head title="Registration fees" />
          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {c.pricing.map((t) => (
              <li key={t.name} className={cn("flex flex-col border bg-background p-7", radius, t.highlighted ? "border-primary ring-1 ring-primary" : "border-border")}>
                <p className="flex items-center justify-between gap-3 font-semibold text-foreground">
                  {t.name}
                  {t.highlighted && <span className={cn("bg-primary px-2.5 py-0.5 text-xs text-primary-foreground", btnRadius)}>Best value</span>}
                </p>
                <p className="mt-3 text-4xl font-semibold tracking-tight text-foreground" style={heading}>
                  {t.price}
                </p>
                {t.note && <p className="mt-1 text-sm text-muted-foreground">{t.note}</p>}
                {t.features?.length > 0 && (
                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-6">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-foreground">
                        <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
                <Btn href={cta.href} variant={t.highlighted ? "primary" : "outline"} className="mt-7 w-full">
                  {cta.label}
                </Btn>
              </li>
            ))}
          </ul>
        </>
      );

    case "registration": {
      const r = s.registration;
      const tiers = r.tiers?.length ? r.tiers : [];
      return (
        <>
          <Head
            title="Registration"
            text={concluded ? "Fees and deadlines for the next edition are announced with its programme." : "Fees are announced with the programme. Register early for the lowest rate."}
            aside={<Btn href={cta.href}>{cta.label}</Btn>}
          />
          {r.categories?.length > 0 && tiers.length > 0 && c.pricing.length === 0 && (
            <div className={cn("mt-10 overflow-x-auto border border-border bg-background", radius)}>
              <table className="w-full min-w-[620px] text-left text-[15px]">
                <thead className="bg-secondary text-sm text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 font-medium">Category</th>
                    {tiers.map((t) => (
                      <th key={t} className="px-5 py-3 font-medium">
                        {t}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {r.categories.map((cat) => (
                    <tr key={cat}>
                      <td className="px-5 py-3.5 font-medium text-foreground">{cat}</td>
                      {tiers.map((t) => (
                        <td key={t} className="px-5 py-3.5 text-muted-foreground">
                          TBA
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
            {[
              { title: "In person includes", items: r.inPerson },
              { title: "Virtual includes", items: r.virtual },
            ].map((blk) => (
              <div key={blk.title}>
                <h3 className="text-lg font-semibold text-foreground">{blk.title}</h3>
                <ul className="mt-4 space-y-3">
                  {blk.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-[15px] text-foreground/90">
                      <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {(r.payment || r.groups || r.cancellation?.length > 0) && (
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-8 text-sm leading-relaxed text-muted-foreground md:grid-cols-3">
              {r.payment && (
                <p>
                  <span className="mb-1 block font-semibold text-foreground">Payment</span>
                  {r.payment}
                </p>
              )}
              {r.groups && (
                <p>
                  <span className="mb-1 block font-semibold text-foreground">Groups</span>
                  {r.groups}
                </p>
              )}
              {r.cancellation?.length > 0 && (
                <details className="group/cx">
                  <summary className="flex cursor-pointer list-none items-center gap-1.5 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                    Cancellation policy <ChevronDown aria-hidden className="h-4 w-4 transition-transform group-open/cx:rotate-180" />
                  </summary>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4">
                    {r.cancellation.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
          )}
        </>
      );
    }

    case "venue":
      return (
        <div className={cn("grid grid-cols-[minmax(0,1fr)] gap-10 lg:items-center", c.venue.image && "lg:grid-cols-2 lg:gap-16")}>
          <div>
            <Head title={label === "Venue" ? "Venue" : label} />
            <p className={cn("mt-5 flex items-center gap-2 text-lg font-semibold", isTba(c.venue.name) && c.venue.name.startsWith("Venue") ? "text-muted-foreground" : "text-foreground")}>
              <MapPin aria-hidden className="h-5 w-5 shrink-0 text-primary" />
              {c.venue.name}
              {c.venue.address && c.venue.address !== c.venue.name ? `, ${c.venue.address}` : ""}
            </p>
            {c.venue.text && <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{c.venue.text}</p>}
            {c.venue.mapUrl && (
              <Btn href={c.venue.mapUrl} external variant="outline" className="mt-7">
                Open in Maps <ArrowUpRight aria-hidden className="h-4 w-4" />
              </Btn>
            )}
          </div>
          {c.venue.image && (
            <div className={cn("relative aspect-[4/3] overflow-hidden bg-secondary", radius)}>
              <SmartImage src={c.venue.image} alt={c.venue.name || "Venue"} fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
            </div>
          )}
        </div>
      );

    case "accommodation":
      return (
        <div className={cn("grid grid-cols-[minmax(0,1fr)] gap-10 lg:items-center", c.accommodation.image && "lg:grid-cols-2 lg:gap-16")}>
          <div>
            <Head title={c.accommodation.title || label} />
            {c.accommodation.text && <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">{c.accommodation.text}</p>}
            {c.accommodation.link && (
              <Btn href={c.accommodation.link} external className="mt-7">
                Book a room <ArrowUpRight aria-hidden className="h-4 w-4" />
              </Btn>
            )}
          </div>
          {c.accommodation.image && (
            <div className={cn("relative aspect-[4/3] overflow-hidden bg-secondary", radius)}>
              <SmartImage src={c.accommodation.image} alt={c.accommodation.title || "Accommodation"} fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
            </div>
          )}
        </div>
      );

    case "gallery":
      return (
        <>
          <Head title={label} />
          <ViewAll items={c.gallery} limit={6} noun="photos" className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
            {(g, i) => (
              <li key={`${g.url}-${i}`}>
                <figure>
                  <div className={cn("relative aspect-[4/3] overflow-hidden bg-secondary", radius)}>
                    <SmartImage src={g.url} alt={g.caption || ""} fill sizes="(min-width: 768px) 360px, 50vw" className="object-cover" />
                  </div>
                  {g.caption && <figcaption className="mt-2 text-sm text-muted-foreground">{g.caption}</figcaption>}
                </figure>
              </li>
            )}
          </ViewAll>
        </>
      );

    case "videos":
      return (
        <>
          <Head title={label} />
          <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.videos
              .filter((v) => youtubeId(v.url))
              .map((v) => {
                const vid = youtubeId(v.url);
                return (
                  <li key={vid}>
                    <a href={`https://www.youtube.com/watch?v=${vid}`} target="_blank" rel="noopener" className="group block">
                      <span className={cn("relative block aspect-video overflow-hidden bg-secondary", radius)}>
                        <SmartImage src={`https://i.ytimg.com/vi/${vid}/hqdefault.jpg`} alt="" fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                        <span className="absolute inset-0 grid place-items-center bg-black/20 transition-colors group-hover:bg-black/5">
                          <span className="grid h-12 w-12 place-items-center rounded-full bg-white/95 text-foreground shadow">
                            <Play aria-hidden className="ml-0.5 h-5 w-5" fill="currentColor" />
                          </span>
                        </span>
                      </span>
                      <span className="mt-3 block font-semibold leading-snug text-foreground group-hover:text-primary">
                        {v.title || "Watch the video"}
                        <span className="sr-only"> (opens YouTube in a new tab)</span>
                      </span>
                    </a>
                  </li>
                );
              })}
          </ul>
        </>
      );

    case "testimonials":
      return (
        <>
          <Head title={label} />
          <ul className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {c.testimonials.map((t, i) => (
              <li key={i}>
                <figure className="border-l-2 border-primary pl-5">
                  <blockquote className="leading-relaxed text-foreground">“{t.quote.replace(/^[“"]|[”"]$/g, "")}”</blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold text-foreground">{t.name}</span>
                    {t.role && <span className="block text-muted-foreground">{t.role}</span>}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </>
      );

    case "sponsors":
      return (
        <>
          <Head title={label === "Sponsors" ? "Partners & sponsors" : label} center />
          <ul className={cn("mt-10 grid grid-cols-2 overflow-hidden border border-border bg-border sm:grid-cols-3 lg:grid-cols-5", "gap-px", radius)}>
            {c.sponsors.map((p) => {
              const inner = p.logo ? (
                <span className="relative block h-12 w-full">
                  <SmartImage src={p.logo} alt={p.name} fill sizes="180px" className="object-contain" />
                </span>
              ) : (
                <span className="text-sm font-semibold text-foreground">{p.name}</span>
              );
              return (
                <li key={p.name} className="grid h-28 place-items-center bg-background px-6">
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noopener" aria-label={p.name} className="block w-full">
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </li>
              );
            })}
          </ul>
        </>
      );

    case "editions":
      return (
        <>
          <Head title="Past editions" />
          <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.pastEditions.map((e, i) => {
              const inner = (
                <>
                  {e.image && (
                    <span className={cn("relative block aspect-[16/10] overflow-hidden bg-secondary", radius)}>
                      <SmartImage src={e.image} alt="" fill sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                    </span>
                  )}
                  <span className="mt-3 block font-semibold text-foreground group-hover:text-primary">{e.title}</span>
                  {(e.dates || e.city) && <span className="mt-0.5 block text-sm text-muted-foreground">{[e.dates, e.city].filter(Boolean).join(" · ")}</span>}
                  {e.url && (
                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      View details <ArrowUpRight aria-hidden className="h-4 w-4" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </span>
                  )}
                </>
              );
              return (
                <li key={`${e.title}-${i}`}>
                  {e.url ? (
                    <a href={e.url} target="_blank" rel="noopener" className="group block">
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </li>
              );
            })}
          </ul>
        </>
      );

    case "faq":
      return (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <Head title="Frequently asked questions" />
          <ul className={rows}>
            {s.faqs.map((f) => (
              <li key={f.q}>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="-mt-1 pb-5 pr-8 leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      );
  }
}

/* Footer ---------------------------------------------------------------------------------------------- */

function Organiser({ c }: { c: SiteConference }) {
  return (
    <p className="text-sm opacity-70">
      {c.partner?.name && (
        <>
          Organised by{" "}
          {c.partner.url ? (
            <a href={c.partner.url} target="_blank" rel="noopener" className="font-semibold underline-offset-4 hover:underline">
              {c.partner.name}
            </a>
          ) : (
            <span className="font-semibold">{c.partner.name}</span>
          )}
          {" · "}
        </>
      )}
      Part of{" "}
      <Link href="/" className="font-semibold underline-offset-4 hover:underline">
        {ORGANIZER}
      </Link>
      {" · "}
      <Link href="/conferences" className="underline-offset-4 hover:underline">
        All conferences
      </Link>
    </p>
  );
}

function ContactList({ c }: { c: SiteConference }) {
  const f = c.footer;
  return (
    <ul className="space-y-2.5 text-sm">
      {f.email && (
        <li>
          <a href={`mailto:${f.email}`} className="inline-flex items-center gap-2 break-all opacity-85 hover:underline hover:opacity-100">
            <Mail aria-hidden className="h-4 w-4 shrink-0" /> {f.email}
          </a>
        </li>
      )}
      {f.phone && (
        <li>
          <a href={`tel:${f.phone.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-2 opacity-85 hover:underline hover:opacity-100">
            <Phone aria-hidden className="h-4 w-4 shrink-0" /> {f.phone}
          </a>
        </li>
      )}
      {f.whatsapp && (
        <li>
          <a href={`https://wa.me/${f.whatsapp.replace(/[^\d]/g, "")}`} target="_blank" rel="noopener" className="inline-flex items-center gap-2 opacity-85 hover:underline hover:opacity-100">
            <MessageCircle aria-hidden className="h-4 w-4 shrink-0" /> WhatsApp {f.whatsapp}
          </a>
        </li>
      )}
      {f.address && (
        <li className="inline-flex items-start gap-2 opacity-85">
          <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0" /> {f.address}
        </li>
      )}
      <li>
        <Link href="/contact" className="inline-flex items-center gap-1.5 font-semibold hover:underline">
          Contact the team <ArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </li>
    </ul>
  );
}

function Socials({ c }: { c: SiteConference }) {
  if (!c.footer.socials.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {c.footer.socials.map((x) => (
        <li key={x.label}>
          <a href={x.href} target="_blank" rel="noopener" className={cn("inline-flex border border-current/25 px-3 py-1.5 text-xs font-semibold hover:border-current/60", btnRadius)}>
            {x.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Footer({ ctx, links }: { ctx: Ctx; links: NavLink[] }) {
  const { c, concluded, cta } = ctx;
  const copyright = ["©", c.year || "", c.name].filter(Boolean).join(" ");
  const colTitle = "text-sm font-semibold";

  const band = c.layout.footer === "band" && (
    <div className="bg-primary text-primary-foreground">
      <div className={cn(W, "flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center")}>
        <p className="max-w-2xl text-3xl font-semibold leading-tight" style={heading}>
          {concluded ? "See you at the next edition." : "Join us in person or online."}
        </p>
        <Btn href={cta.href} variant="light">
          {cta.label} <ArrowRight aria-hidden className="h-4 w-4" />
        </Btn>
      </div>
    </div>
  );

  if (c.layout.footer === "minimal") {
    return (
      <footer id="footer" className="border-t border-border bg-background">
        <div className={cn(W, "flex flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between")}>
          <div className="max-w-sm space-y-3">
            <Brand c={c} />
            {c.footer.about && <p className="text-sm text-muted-foreground">{c.footer.about}</p>}
          </div>
          <ContactList c={c} />
          <Socials c={c} />
        </div>
        <div className="border-t border-border">
          <div className={cn(W, "flex flex-col gap-2 py-4 text-sm sm:flex-row sm:justify-between")}>
            <span className="text-muted-foreground">{copyright}</span>
            <Organiser c={c} />
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer id="footer">
      {band}
      <div className="bg-[var(--cs-dark)] text-[var(--cs-on-dark)]">
        <div className={cn(W, "grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]")}>
          <div className="space-y-4">
            <Brand c={c} />
            {c.footer.about && <p className="max-w-xs text-sm leading-relaxed opacity-70">{c.footer.about}</p>}
            <Socials c={c} />
          </div>
          <div>
            <p className={colTitle}>Conference</p>
            <ul className="mt-4 space-y-2 text-sm">
              {links.slice(0, Math.ceil(links.length / 2)).map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="opacity-75 hover:underline hover:opacity-100">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={colTitle}>Information</p>
            <ul className="mt-4 space-y-2 text-sm">
              {links.slice(Math.ceil(links.length / 2)).map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="opacity-75 hover:underline hover:opacity-100">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={colTitle}>Contact</p>
            <div className="mt-4">
              <ContactList c={c} />
            </div>
          </div>
        </div>
        <div className="border-t border-current/15">
          <div className={cn(W, "flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:justify-between")}>
            <span className="opacity-60">{copyright}</span>
            <Organiser c={c} />
          </div>
        </div>
      </div>
    </footer>
  );
}
