import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { ORGANIZER } from "@/lib/data/conference-common";
import { Brand } from "./header";
import type { SiteConference } from "./theme";
import { Btn, W, btnRadius, heading, type Ctx, type NavLink } from "./ui";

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

export function Footer({ ctx, links }: { ctx: Ctx; links: NavLink[] }) {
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
