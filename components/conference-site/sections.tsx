// The content sections of a conference site, in the order set by its layout (see visibleSections in ./theme).
import type { ReactNode } from "react";
import { ArrowUpRight, Check, ChevronDown, Download, MapPin, Play } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { cn } from "@/lib/utils";
import type { SiteSectionId } from "@/lib/data/conference-site";
import { sectionLabel, statsOf, youtubeId } from "./theme";
import { Btn, Head, SUBMIT, TBA, ViewAll, W, btnRadius, heading, isTba, radius, rows, type Ctx } from "./ui";

export function Section({ id, ctx, tinted }: { id: SiteSectionId; ctx: Ctx; tinted: boolean }) {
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
