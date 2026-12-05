"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, ArrowRight, Baby, Brain, ChevronDown, HeartPulse, Mail, Ribbon, Stethoscope, type LucideIcon } from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useContent } from "@/components/providers/content-provider";
import { isActive } from "@/components/layout/nav-shared";
import type { NavbarCta, NavbarLogo } from "@/components/layout/navbar";
import { groupConferences, type GroupIcon } from "@/lib/data/conference-groups";
import { cn } from "@/lib/utils";

const GROUP_ICONS: Record<GroupIcon, LucideIcon> = {
  stethoscope: Stethoscope,
  activity: Activity,
  brain: Brain,
  ribbon: Ribbon,
  baby: Baby,
  "heart-pulse": HeartPulse,
};

/** Phone menu panel. Loaded by the navbar the first time the menu button is tapped. */
export default function MobileMenu({
  open,
  onOpenChange,
  logo,
  ctaButton,
  ctaHref,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  logo: NavbarLogo;
  ctaButton: NavbarCta;
  ctaHref?: string;
}) {
  const pathname = usePathname() ?? "/";
  const { conferences, conferenceSettings, posts, footer } = useContent();
  // From Sanity: the flagship card (Conference settings) and the published conference pages.
  const FLAGSHIP = conferenceSettings.flagship;
  const PUBLISHED_CONFERENCES = conferences.filter((c) => c.published);
  const GROUPS = groupConferences(PUBLISHED_CONFERENCES);
  const LATEST_POSTS = posts.slice(0, 3);
  const close = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-sm">
        <SheetTitle className="sr-only">Menu</SheetTitle>

        {/* Header: logo (the sheet's own close button sits top right) */}
        <div className="flex h-20 shrink-0 items-center border-b border-border px-5">
          <Link href="/" onClick={close} className="relative h-12 w-40">
            <Image src={logo.src || "/atlas-logo.png"} alt={logo.alt || "Atlas Conferences & Events"} fill className="object-contain object-left" sizes="160px" />
          </Link>
        </div>

        {/* Links */}
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5">
          <MobileLink index={0} href="/" label="Home" active={pathname === "/"} onClick={close} />
          <MobileLink index={1} href="/about" label="About" active={isActive(pathname, "/about")} onClick={close} />

          <MobileSection index={2} label="Conferences" active={isActive(pathname, "/conferences")}>
            {/* Flagship */}
            <Link href={FLAGSHIP.href} onClick={close} className="group/f flex items-center gap-3 rounded-xl bg-secondary p-4 transition-colors active:bg-accent">
              <span className="min-w-0 flex-1">
                <span className="block text-base font-semibold text-foreground">{FLAGSHIP.name}</span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {FLAGSHIP.dates} · {FLAGSHIP.city}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 text-primary transition-transform duration-200 group-hover/f:translate-x-0.5" />
            </Link>

            {/* Field groups, each opening its conference pages */}
            <div className="mt-2">
              {GROUPS.map((g) => (
                <MobileSubgroup key={g.title} title={g.title} icon={GROUP_ICONS[g.icon] ?? Stethoscope} count={g.items.length}>
                  <ul className="mb-2 ml-4 border-l border-border pl-4">
                    {g.items.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={`/conferences/${c.slug}`}
                          target="_blank"
                          rel="noopener"
                          prefetch={false}
                          onClick={close}
                          className={cn(
                            "block py-2 text-sm leading-snug transition-colors hover:text-primary",
                            pathname === `/conferences/${c.slug}` ? "font-medium text-primary" : "text-muted-foreground",
                          )}
                        >
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </MobileSubgroup>
              ))}
            </div>
            <Link href="/conferences" onClick={close} className="group/a mt-1 inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-primary">
              All {PUBLISHED_CONFERENCES.length} conferences <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/a:translate-x-0.5" />
            </Link>
          </MobileSection>

                    <MobileSection index={3} label="Blog" active={isActive(pathname, "/blog")}>
            <ul>
              {LATEST_POSTS.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} onClick={close} className="block py-2.5">
                    <span className="block text-[15px] font-medium leading-snug text-foreground">{post.title}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">
                      {post.category} · {post.readTime}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/blog" onClick={close} className="group/a mt-1 inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-primary">
              All posts <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/a:translate-x-0.5" />
            </Link>
          </MobileSection>

          <MobileLink index={4} href="/contact" label="Contact" active={isActive(pathname, "/contact")} onClick={close} />

          {/* Event + contact, so the menu is useful even before you tap anything */}
          <div className="atlas-rise mt-8 space-y-3 pb-6" style={{ animationDelay: "260ms" }}>
            <p className="text-sm text-muted-foreground">
              {FLAGSHIP.name} · {FLAGSHIP.dates} · {FLAGSHIP.city}
            </p>
            {footer.email && (
              <a href={`mailto:${footer.email}`} className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary">
                <Mail className="h-4 w-4 text-primary" />
                {footer.email}
              </a>
            )}
          </div>
        </nav>

        {/* Action, pinned to the bottom */}
        <div className="shrink-0 border-t border-border p-5">
          {ctaHref ? (
            <Link href={ctaHref} onClick={close} className="atlas-btn flex w-full">
              {ctaButton.text || "Get tickets"} <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <Button
              onClick={() => {
                close();
                ctaButton.onClick?.();
              }}
              className="atlas-btn flex w-full"
            >
              {ctaButton.text || "Get tickets"} <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

/** Stagger: each top-level row rises in 50ms after the previous one when the menu opens. */
const rise = (index: number) => ({ className: "atlas-rise", style: { animationDelay: `${60 + index * 50}ms` } });

function MobileLink({ index, href, label, active, onClick }: { index: number; href: string; label: string; active: boolean; onClick: () => void }) {
  const r = rise(index);
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      style={r.style}
      className={cn(
        r.className,
        "group/l flex items-center justify-between border-b border-border py-4 text-lg font-medium transition-colors",
        active ? "text-primary" : "text-foreground hover:text-primary",
      )}
    >
      {label}
      <ArrowRight className="h-4 w-4 -translate-x-1 text-muted-foreground opacity-0 transition-[opacity,transform] duration-200 group-hover/l:translate-x-0 group-hover/l:opacity-100" />
    </Link>
  );
}

/** Height animates smoothly (grid rows 0fr -> 1fr) instead of snapping open. */
function Collapse({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
      inert={!open}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

/** A top-level row that opens to show its sub-links (Conferences, Blog). Starts open on its own section. */
function MobileSection({ index, label, active, children }: { index: number; label: string; active: boolean; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(active);
  const r = rise(index);
  return (
    <div className={cn(r.className, "border-b border-border")} style={r.style}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn("flex w-full items-center justify-between py-4 text-left text-lg font-medium transition-colors", active || open ? "text-primary" : "text-foreground")}
      >
        {label}
        <ChevronDown className={cn("h-5 w-5 text-muted-foreground transition-transform duration-300", open && "rotate-180 text-primary")} />
      </button>
      <Collapse open={open}>
        <div className="pb-4">{children}</div>
      </Collapse>
    </div>
  );
}

/** A field group inside Conferences: icon, name, count; opens its conference pages. */
function MobileSubgroup({ title, icon: Icon, count, children }: { title: string; icon: LucideIcon; count: number; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 py-3 text-left text-[15px] font-medium text-foreground"
      >
        <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-200", open ? "bg-primary text-white" : "bg-primary/10 text-primary")}>
          <Icon className="h-4 w-4" />
        </span>
        <span className="flex-1">{title}</span>
        <span className="text-sm text-muted-foreground">{count}</span>
        <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform duration-300", open && "rotate-180")} />
      </button>
      <Collapse open={open}>{children}</Collapse>
    </div>
  );
}
