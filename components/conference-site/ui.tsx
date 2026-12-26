// Shared pieces of a conference site: links, layout constants and the small building blocks every part uses.
import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ConferenceSettings } from "@/lib/data/conference-settings";
import type { SiteConference } from "./theme";

const contactLink = (topic: string) => `/contact?topic=${encodeURIComponent(topic)}`;
export const SUBMIT = contactLink("Abstract submission");
export const REGISTER = contactLink("Registration");
export const NOTIFY = contactLink("Something else");
export const TBA = "To be announced";

export type NavLink = { href: string; label: string };
export type Ctx = { c: SiteConference; s: ConferenceSettings; concluded: boolean; cta: NavLink };

export const W = "mx-auto w-full max-w-6xl px-5 sm:px-6";
export const heading = { fontFamily: "var(--font-heading)" };
export const radius = "rounded-[var(--cs-radius)]";
export const btnRadius = "rounded-[var(--cs-btn-radius)]";

/* Building blocks --------------------------------------------------------------------------------------- */

export function Btn({ href, children, variant = "primary", external = false, className }: { href: string; children: ReactNode; variant?: "primary" | "outline" | "light"; external?: boolean; className?: string }) {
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
export function Head({ title, text, aside, center = false }: { title: string; text?: string; aside?: ReactNode; center?: boolean }) {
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
export function ViewAll<T>({ items, limit, className, noun, children }: { items: T[]; limit: number; className: string; noun: string; children: (item: T, i: number) => ReactNode }) {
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

export const isTba = (v: string) => !v || v === TBA;

/** A two-column row list with hairlines, used for dates, awards, committee and the like. */
export const rows = "divide-y divide-border border-y border-border";
