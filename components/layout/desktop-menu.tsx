"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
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
import { isActive, navColor, topItem } from "@/components/layout/nav-shared";
import { conferencesByYear } from "@/lib/data/conference-groups";
import { cn } from "@/lib/utils";

/** Desktop dropdown menu. Loaded by the navbar on wide screens only, so phones never download it. */
export default function DesktopMenu() {
  const pathname = usePathname() ?? "/";
  const { conferences, conferenceSettings, posts } = useContent();
  // From Sanity: the flagship card (Conference settings) and the published conference pages.
  const FLAGSHIP = conferenceSettings.flagship;
  const PUBLISHED_CONFERENCES = conferences.filter((c) => c.published);
  const YEARS = conferencesByYear(PUBLISHED_CONFERENCES);
  const LATEST_POSTS = posts.slice(0, 3);
  const color = (href: string) => navColor(pathname, href);

  return (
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
            <NavigationMenuTrigger className={cn(topItem, color("/conferences"))}>Past Conferences</NavigationMenuTrigger>
            {/* All from Sanity. Flagship card + one column per year (newest first), each listing that
                year's conference pages (/conferences/<slug>, new tab); long years scroll. */}
            <NavigationMenuContent>
              <ul
                className="grid gap-2 p-4 md:w-[560px] lg:w-[min(960px,calc(100vw-4rem))] lg:grid-cols-[240px_repeat(var(--years),minmax(0,1fr))]"
                style={{ "--years": Math.max(YEARS.length, 1) } as React.CSSProperties}
              >
                <li className="lg:row-span-2">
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

                {YEARS.map((y) => (
                  <li key={y.title} className="flex min-w-0 flex-col">
                    <p className="flex items-baseline justify-between gap-2 border-b border-border/60 px-3 pb-2 pt-1">
                      <span className="text-sm font-bold text-foreground">{y.title}</span>
                      <span className="text-xs text-muted-foreground">
                        {y.items.length} {y.items.length === 1 ? "conference" : "conferences"}
                      </span>
                    </p>
                    <ul className="mt-1 max-h-[min(22rem,calc(100vh-14rem))] overflow-y-auto overscroll-contain pr-1">
                      {y.items.map((c) => (
                        <li key={c.slug}>
                          <NavigationMenuLink
                            className={cn(
                              "rounded-lg px-3 py-2 text-sm font-medium leading-snug text-foreground hover:bg-accent hover:text-primary",
                              pathname === `/conferences/${c.slug}` && "bg-accent text-primary",
                            )}
                            render={<Link href={`/conferences/${c.slug}`} target="_blank" rel="noopener" prefetch={false} />}
                          >
                            {c.name}
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}

                <li className="lg:col-[2/-1]">
                  <NavigationMenuLink
                    render={
                      <Link
                        href="/conferences"
                        className="flex flex-row items-center gap-1.5 rounded-lg p-3 text-sm font-semibold text-primary hover:bg-accent"
                      />
                    }
                  >
                    All {PUBLISHED_CONFERENCES.length} past conferences <ArrowRight className="h-3.5 w-3.5 text-tertiary-strong" />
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
