"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";

/** Phone menu for a conference site: a small dropdown that closes when a link is tapped or Escape is pressed. */
export function SiteMobileNav({ links, cta }: { links: { href: string; label: string }[]; cta: { label: string; href: string } }) {
  const [open, setOpen] = React.useState(false);
  const panelId = React.useId();

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="relative lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="grid h-11 w-11 place-items-center rounded-[var(--cs-btn-radius)] border border-current/25"
      >
        {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      {open && (
        <div
          id={panelId}
          className="absolute right-0 top-full z-50 mt-2 max-h-[75vh] w-[min(18rem,calc(100vw-2rem))] overflow-y-auto rounded-[var(--cs-radius)] border border-border bg-background p-2 text-foreground shadow-xl"
        >
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-[var(--cs-btn-radius)] px-3 py-2.5 text-base font-medium hover:bg-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={cta.href}
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center rounded-[var(--cs-btn-radius)] bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
          >
            {cta.label}
          </a>
        </div>
      )}
    </div>
  );
}
