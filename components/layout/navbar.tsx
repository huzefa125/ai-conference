"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, ArrowRight, Baby, Brain, ChevronDown, ChevronRight, HeartPulse, Mail, Menu, Ribbon, Stethoscope, type LucideIcon } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPopup,
  NavigationMenuPositioner,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { useContent } from "@/components/providers/content-provider";
import { groupConferences, groupId, type GroupIcon } from "@/lib/data/conference-groups";

const GROUP_ICONS: Record<GroupIcon, LucideIcon> = {
  stethoscope: Stethoscope,
  activity: Activity,
  brain: Brain,
  ribbon: Ribbon,
  baby: Baby,
  "heart-pulse": HeartPulse,
};
import { cn } from "@/lib/utils";

export interface NavItem {
  title: string;
  href: string;
}

export interface NavbarLogo {
  src?: string;
  alt?: string;
  href?: string;
  title?: string;
}

export interface NavbarCta {
  text?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export interface NavbarProps {
  logo?: NavbarLogo;
  navigationItems?: NavItem[];
  ctaButton?: NavbarCta;
  className?: string;
}

/** Home is active only on "/"; other sections also stay active on their sub-pages (e.g. /blog/post). */
function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const topItem = "atlas-underline bg-transparent text-[15px] font-medium hover:bg-transparent hover:text-primary focus:bg-transparent data-[popup-open]:bg-transparent data-[popup-open]:text-primary";


export function Navbar({
  logo = {
    src: "/atlas-logo.png",
    alt: "Atlas Conferences & Events",
    href: "/",
  },
  ctaButton = {
    text: "Get tickets",
  },
  className = "",
}: NavbarProps) {
  const pathname = usePathname() ?? "/";
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { conferences, conferenceSettings, posts, footer } = useContent();
  // From Sanity: the flagship card (Conference settings) and the published conference pages.
  const FLAGSHIP = conferenceSettings.flagship;
  const PUBLISHED_CONFERENCES = conferences.filter((c) => c.published);
  const GROUPS = groupConferences(PUBLISHED_CONFERENCES);
  const LATEST_POSTS = posts.slice(0, 3);
  const ctaHref = ctaButton.href ?? (ctaButton.onClick ? undefined : "/#tickets");
  const color = (href: string) => (isActive(pathname, href) ? "text-primary" : "text-foreground");
  const close = () => setMobileOpen(false);

  return (
    <header className={`w-full ${className}`}>
      <div className="flex h-24 sm:h-28 items-center justify-between border-b border-border/80">
        {/* Brand logo */}
        <Link href={logo.href || "/"} className="flex items-center gap-3 group shrink-0">
          <div className="relative h-16 sm:h-20 w-56 sm:w-72 md:w-80 overflow-hidden flex items-center">
            <Image
              src={logo.src || "/atlas-logo.png"}
              alt={logo.alt || "Atlas Conferences & Events"}
              fill
              loading="eager"
              className="object-contain object-left group-hover:scale-105 transition-transform duration-200"
              sizes="(max-width: 768px) 240px, 320px"
            />
          </div>
          {logo.title && <span className="text-xl sm:text-2xl font-bold">{logo.title}</span>}
        </Link>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  render={<Link href="/" aria-current={isActive(pathname, "/") ? "page" : undefined} className={cn(topItem, color("/"))} />}
                >
                  Home
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  render={<Link href="/about" aria-current={isActive(pathname, "/about") ? "page" : undefined} className={cn(topItem, color("/about"))} />}
                >
                  About
                </NavigationMenuLink>
              </NavigationMenuItem>

              {/* Conferences dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={cn(topItem, color("/conferences"))}>Conferences</NavigationMenuTrigger>
                {/* All from Sanity. Flagship card + the field groups (earlier style). Hovering a group opens a
                    small child menu with that group's conference pages (/conferences/<slug>). */}
                <NavigationMenuContent>
                  <ul className="grid gap-2 p-4 md:w-[560px] lg:w-[min(960px,calc(100vw-4rem))] lg:grid-cols-[240px_1fr_1fr_1fr]">
                    <li className="lg:row-span-3">
                      <NavigationMenuLink
                        render={
                          <Link
                            href={FLAGSHIP.href}
                            className="flex h-full w-full flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-xs transition-colors hover:border-primary/40"
                          />
                        }
                      >
                        <div>
                          <h4 className="text-base font-bold leading-snug text-foreground">{FLAGSHIP.name}</h4>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{FLAGSHIP.summary}</p>
                        </div>
                        <div className="flex items-center justify-between border-t border-border/60 pt-4 text-xs font-semibold text-primary">
                          <span>{FLAGSHIP.dates}</span>
                          <span className="flex items-center gap-1">
                            {FLAGSHIP.city.split(",")[0]} <ChevronRight className="h-3 w-3" />
                          </span>
                        </div>
                      </NavigationMenuLink>
                    </li>

                    {GROUPS.map((g) => (
                      <li key={g.title} className="group/item relative">
                        <NavigationMenuLink
                          className="flex-row items-center justify-between gap-2 rounded-lg p-3 group-hover/item:bg-accent"
                          render={<Link href={`/conferences#${groupId(g.title)}`} />}
                        >
                          <span>
                            <span className="block text-sm font-semibold leading-snug text-foreground">{g.title}</span>
                            <span className="mt-1 block text-xs leading-snug text-muted-foreground">
                              {g.items.length} {g.items.length === 1 ? "conference" : "conferences"}
                            </span>
                          </span>
                          <ChevronRight aria-hidden className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover/item:translate-x-0.5 group-hover/item:text-primary" />
                        </NavigationMenuLink>

                        {/* Child menu: opens on hover / keyboard focus, just below the group.
                            Padding (not margin) bridges the gap so the hover path is unbroken. */}
                        <div className="invisible absolute left-3 top-full z-50 translate-y-1 pt-1 opacity-0 transition-[opacity,transform,visibility] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/item:visible group-focus-within/item:translate-y-0 group-focus-within/item:opacity-100 group-hover/item:visible group-hover/item:translate-y-0 group-hover/item:opacity-100">
                          <ul className="w-[320px] rounded-xl border border-border bg-popover p-2 shadow-lg">
                            {g.items.map((c) => (
                              <li key={c.slug}>
                                <NavigationMenuLink
                                  className={cn(
                                    "rounded-lg px-3 py-2.5 text-sm font-medium leading-snug text-foreground",
                                    pathname === `/conferences/${c.slug}` && "bg-accent text-primary",
                                  )}
                                  render={<Link href={`/conferences/${c.slug}`} />}
                                >
                                  {c.name}
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </li>
                    ))}

                    <li className="lg:col-span-3">
                      <NavigationMenuLink
                        render={
                          <Link
                            href="/conferences"
                            className="flex flex-row items-center gap-1.5 rounded-lg p-3 text-sm font-semibold text-primary hover:bg-accent"
                          />
                        }
                      >
                        All {PUBLISHED_CONFERENCES.length} conferences <ArrowRight className="h-3.5 w-3.5 text-tertiary-strong" />
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Blog dropdown: latest posts */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={cn(topItem, color("/blog"))}>Blog</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[380px] gap-1 p-4">
                    {LATEST_POSTS.map((p) => (
                      <ListItem key={p.slug} href={`/blog/${p.slug}`} title={p.title}>
                        {p.category} · {p.readTime}
                      </ListItem>
                    ))}
                    <li className="mt-1 border-t border-border/60 pt-1">
                      <NavigationMenuLink
                        render={
                          <Link href="/blog" className="flex flex-row items-center gap-1.5 rounded-lg p-3 text-sm font-semibold text-primary hover:bg-accent" />
                        }
                      >
                        All posts <ArrowRight className="h-3.5 w-3.5 text-tertiary-strong" />
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink
                  className={navigationMenuTriggerStyle()}
                  render={<Link href="/contact" aria-current={isActive(pathname, "/contact") ? "page" : undefined} className={cn(topItem, color("/contact"))} />}
                >
                  Contact
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>

            <NavigationMenuPositioner className="z-50">
              <NavigationMenuPopup />
            </NavigationMenuPositioner>
          </NavigationMenu>
        </div>

        {/* Action button & mobile drawer */}
        <div className="flex items-center space-x-4">
          {ctaHref ? (
            <Link href={ctaHref} className={`atlas-btn hidden md:inline-flex ${ctaButton.className || ""}`}>
                {ctaButton.text || "Get tickets"} <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          ) : (
            <Button
              variant="default"
              onClick={ctaButton.onClick}
              className={`atlas-btn hidden md:inline-flex ${ctaButton.className ||""}`}
            >
              {ctaButton.text || "Get tickets"} <ArrowRight className="ml-1 w-4 h-4" />
            </Button>
          )}

          {/* Mobile sheet menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-11 w-11 rounded-full border border-border lg:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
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
        </div>
      </div>
    </header>
  );
}

function ListItem({ title, children, href, ...props }: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink
        render={
          <Link
            href={href}
            className="block select-none space-y-1 rounded-lg p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
          />
        }
      >
        <div className="text-sm font-semibold leading-snug text-foreground">{title}</div>
        <p className="mt-1 line-clamp-2 text-xs leading-snug text-muted-foreground">{children}</p>
      </NavigationMenuLink>
    </li>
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
