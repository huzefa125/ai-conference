import { ArrowDown, ArrowRight } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { cn } from "@/lib/utils";
import { Btn, SUBMIT, TBA, W, heading, isTba, radius, type Ctx } from "./ui";

const badge = ({ c, concluded }: Ctx) =>
  [c.edition || (c.field ? `${c.field} conference` : "Conference"), c.year ? String(c.year) : "", concluded ? "Concluded" : c.status === "upcoming" ? "Upcoming" : ""].filter(Boolean).join(" · ");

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

export function Hero({ ctx, first }: { ctx: Ctx; first: string }) {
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
