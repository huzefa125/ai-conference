"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, ArrowRight, Baby, Brain, ChevronDown, ChevronRight, HeartPulse, MapPin, Menu, Ribbon, Stethoscope, type LucideIcon } from "lucide-react";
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
import { groupConferences, groupId, type GroupIcon } from "@/lib/data/conference-pages";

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

const topItem = "text-[15px] font-medium hover:text-tertiary-strong";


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
  const { conferences, conferenceSettings, posts } = useContent();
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
              priority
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
                          <ChevronRight aria-hidden className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                        </NavigationMenuLink>

                        {/* Child menu: opens on hover / keyboard focus, just below the group.
                            Padding (not margin) bridges the gap so the hover path is unbroken. */}
                        <div className="invisible absolute left-3 top-full z-50 pt-1 opacity-0 transition-opacity duration-150 group-focus-within/item:visible group-focus-within/item:opacity-100 group-hover/item:visible group-hover/item:opacity-100">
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
            <Link href={ctaHref}>
              <Button
                variant="default"
                className={`atlas-btn hidden md:inline-flex ${ctaButton.className ||""}`}
              >
                {ctaButton.text || "Get tickets"} <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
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
              <Button variant="ghost" size="icon" className="lg:hidden border border-border">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent className="overflow-y-auto">
              <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
              <div className="flex flex-col gap-5 mt-4">
                <div className="relative h-14 w-48 overflow-hidden px-2">
                  <Image src={logo.src || "/atlas-logo.png"} alt={logo.alt || "Atlas Conferences & Events"} fill className="object-contain object-left" sizes="200px" />
                </div>

                <nav aria-label="Mobile" className="space-y-1">
                  <MobileLink href="/" label="Home" active={isActive(pathname, "/")} onClick={close} />
                  <MobileLink href="/about" label="About" active={isActive(pathname, "/about")} onClick={close} />

                  <MobileGroup label="Conferences" href="/conferences" active={isActive(pathname, "/conferences")} onClick={close}>
                    <Link
                      href={FLAGSHIP.href}
                      onClick={close}
                      className="flex items-start gap-2 rounded-lg px-3 py-2 text-sm text-foreground hover:bg-secondary"
                    >
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-tertiary-strong" />
                      <span>
                        {FLAGSHIP.name}
                        <span className="block text-xs text-muted-foreground">
                          {FLAGSHIP.city} · {FLAGSHIP.dates}
                        </span>
                      </span>
                    </Link>
                    {GROUPS.map((g) => {
                      const GIcon = GROUP_ICONS[g.icon] ?? Stethoscope;
                      return (
                        <details key={g.title} className="group">
                          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-secondary [&::-webkit-details-marker]:hidden">
                            <GIcon className="h-3.5 w-3.5 shrink-0 text-primary" />
                            {g.title}
                            <span className="text-xs text-muted-foreground">{g.items.length}</span>
                            <ChevronDown className="ml-auto h-4 w-4 text-muted-foreground transition-transform group-open:rotate-180" />
                          </summary>
                          <div className="mb-1 ml-5 border-l border-border pl-2">
                            {g.items.map((c) => (
                              <Link
                                key={c.slug}
                                href={`/conferences/${c.slug}`}
                                onClick={close}
                                className="block rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-secondary hover:text-primary"
                              >
                                {c.shortName || c.field}
                              </Link>
                            ))}
                          </div>
                        </details>
                      );
                    })}
                  </MobileGroup>

                  <MobileGroup label="Blog" href="/blog" active={isActive(pathname, "/blog")} onClick={close}>
                    {LATEST_POSTS.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/blog/${p.slug}`}
                        onClick={close}
                        className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-secondary"
                      >
                        {p.title}
                      </Link>
                    ))}
                  </MobileGroup>

                  <MobileLink href="/contact" label="Contact" active={isActive(pathname, "/contact")} onClick={close} />
                </nav>

                <div className="pt-4 border-t border-border">
                  {ctaHref ? (
                    <Link
                      href={ctaHref}
                      onClick={close}
                      className="atlas-btn flex w-full"
                    >
                      {ctaButton.text || "Get tickets"} <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <Button
                      onClick={() => {
                        close();
                        ctaButton.onClick?.();
                      }}
                      className="atlas-btn flex w-full"
                    >
                      {ctaButton.text || "Get tickets"} <ArrowRight className="w-4 h-4" />
                    </Button>
                  )}
                </div>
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

function MobileLink({ href, label, active, onClick }: { href: string; label: string; active: boolean; onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center justify-between rounded-lg px-3 py-2.5 font-mono text-sm font-bold uppercase tracking-wider transition-colors",
        active ? "bg-primary/10 text-primary" : "text-foreground hover:bg-secondary"
      )}
    >
      {label}
      <ArrowRight className="h-4 w-4 opacity-50" />
    </Link>
  );
}

function MobileGroup({
  label,
  href,
  active,
  onClick,
  children,
}: {
  label: string;
  href: string;
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <MobileLink href={href} label={label} active={active} onClick={onClick} />
      <div className="ml-3 border-l border-border pl-2">{children}</div>
    </div>
  );
}
