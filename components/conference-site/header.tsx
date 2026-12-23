import { ChevronDown, Mail, Phone } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { cn } from "@/lib/utils";
import { SiteMobileNav } from "./mobile-nav";
import type { SiteConference } from "./theme";
import { Btn, SUBMIT, W, btnRadius, heading, radius, type Ctx, type NavLink } from "./ui";

export function TopBar({ c }: { c: SiteConference }) {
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

export function Brand({ c }: { c: SiteConference }) {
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

export function Header({ ctx, links }: { ctx: Ctx; links: NavLink[] }) {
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
