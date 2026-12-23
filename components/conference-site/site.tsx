import { MessageCircle } from "lucide-react";
import type { Conference } from "@/lib/data/conference-pages";
import type { ConferenceSettings } from "@/lib/data/conference-settings";
import { Footer } from "./footer";
import { Header, TopBar } from "./header";
import { Hero } from "./hero";
import { Section } from "./sections";
import { navLinks, themeStyle, visibleSections, withDesign } from "./theme";
import { NOTIFY, REGISTER, type Ctx } from "./ui";

/*
 * A conference rendered as its own website (opened in a new tab), with no Atlas navbar or footer.
 * Design: the shared "Conference settings → Design" plus the conference's own overrides. Content: the
 * conference's Sanity document; abstracts, registration and FAQ text come from Conference settings.
 *
 * Style rules: plain section headings, hairline rows and tables instead of icon cards, one accent colour,
 * no gradients or floating badges. Unknown facts read "To be announced".
 *
 * Files: ui.tsx (shared links and building blocks), header.tsx, hero.tsx, sections.tsx, footer.tsx.
 */

export function ConferenceSite({ conference, settings }: { conference: Conference; settings: ConferenceSettings }) {
  const c = withDesign(conference, settings);
  const concluded = c.status === "concluded";
  const cta = {
    label: c.cta?.label || (concluded ? "Get notified" : "Register"),
    href: c.cta?.href || (concluded ? NOTIFY : REGISTER),
  };
  const ctx: Ctx = { c, s: settings, concluded, cta };
  const sections = visibleSections(c, settings);
  const links = navLinks(c, settings);

  return (
    <div style={themeStyle(c.theme)} className="min-h-screen bg-background text-foreground antialiased selection:bg-primary selection:text-primary-foreground">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      <TopBar c={c} />
      <Header ctx={ctx} links={links} />
      <main id="main">
        <Hero ctx={ctx} first={sections[0] ? `#${sections[0]}` : "#footer"} />
        {sections.map((id, i) => (
          <Section key={id} id={id} ctx={ctx} tinted={i % 2 === 1} />
        ))}
      </main>
      <Footer ctx={ctx} links={links} />
      {c.footer.whatsapp && (
        <a
          href={`https://wa.me/${c.footer.whatsapp.replace(/[^\d]/g, "")}`}
          target="_blank"
          rel="noopener"
          className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105"
        >
          <MessageCircle aria-hidden className="h-7 w-7" />
          <span className="sr-only">Chat on WhatsApp (opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}
