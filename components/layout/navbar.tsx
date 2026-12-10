"use client";

import * as React from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isActive, navColor, navLinkBase, topItem } from "@/components/layout/nav-shared";

import { cn } from "@/lib/utils";

const DesktopMenu = dynamic(() => import("@/components/layout/desktop-menu"), { ssr: false, loading: LoadingLinks });
const MobileMenu = dynamic(() => import("@/components/layout/mobile-menu"), { ssr: false });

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
  const [menuUsed, setMenuUsed] = React.useState(false);
  const desktop = useWide();
  const ctaHref = ctaButton.href ?? (ctaButton.onClick ? undefined : "/#tickets");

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
          {desktop ? <DesktopMenu /> : <PlainLinks pathname={pathname} />}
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
          <Button
            variant="ghost"
            size="icon"
            aria-haspopup="dialog"
            aria-expanded={mobileOpen}
            className="h-11 w-11 rounded-full border border-border lg:hidden"
            onClick={() => {
              setMenuUsed(true);
              setMobileOpen(true);
            }}
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle menu</span>
          </Button>
          {menuUsed && (
            <MobileMenu open={mobileOpen} onOpenChange={setMobileOpen} logo={logo} ctaButton={ctaButton} ctaHref={ctaHref} />
          )}
        </div>
      </div>
    </header>
  );
}

const subscribeWide = (onChange: () => void) => {
  const query = window.matchMedia("(min-width: 1024px)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
/** True on wide screens, once the page is running in the browser. */
const useWide = () => React.useSyncExternalStore(subscribeWide, () => window.matchMedia("(min-width: 1024px)").matches, () => false);

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/conferences", label: "Past Conferences", menu: true },
  { href: "/blog", label: "Blog", menu: true },
  { href: "/contact", label: "Contact" },
];

function LoadingLinks() {
  return <PlainLinks pathname={usePathname() ?? "/"} />;
}

/** The same top links without dropdowns: what the server sends, and what shows until the menu has loaded. */
function PlainLinks({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Main" className="relative flex max-w-max flex-1 items-center justify-center">
      <ul className="flex flex-1 list-none items-center justify-center gap-1">
        {LINKS.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={isActive(pathname, l.href) ? "page" : undefined}
              className={cn(navLinkBase, topItem, navColor(pathname, l.href))}
            >
              {l.label}
              {l.menu && <ChevronDown aria-hidden className="relative top-[1px] ms-1.5 size-3.5 text-foreground" />}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
