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
import { groupConferences, groupId } from "@/lib/data/conference-groups";
import { cn } from "@/lib/utils";

/** Desktop dropdown menu. Loaded by the navbar on wide screens only, so phones never download it. */
export default function DesktopMenu() {
  const pathname = usePathname() ?? "/";
  const { conferences, conferenceSettings, posts } = useContent();
  // From Sanity: the flagship card (Conference settings) and the published conference pages.
  const FLAGSHIP = conferenceSettings.flagship;
  const PUBLISHED_CONFERENCES = conferences.filter((c) => c.published);
  const GROUPS = groupConferences(PUBLISHED_CONFERENCES);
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
                              render={<Link href={`/conferences/${c.slug}`} target="_blank" rel="noopener" prefetch={false} />}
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
