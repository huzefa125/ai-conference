import type { CSSProperties } from "react";
import type { Conference } from "@/lib/data/conference-pages";
import type { ConferenceSettings } from "@/lib/data/conference-settings";
import { SITE_SECTION_LABELS, resolveDesign, type HeadingFont, type SiteLayout, type SiteSectionId, type SiteTheme } from "@/lib/data/conference-site";

/** A conference with its final design: the shared design from Conference settings plus its own overrides. */
export type SiteConference = Omit<Conference, "theme" | "layout"> & { theme: SiteTheme; layout: SiteLayout };

export const withDesign = (c: Conference, s: ConferenceSettings): SiteConference => ({ ...c, ...resolveDesign(s.design, c) });

const HEADING_FONTS: Record<HeadingFont, string> = {
  jakarta: "var(--font-jakarta), var(--font-plex-sans), ui-sans-serif, system-ui, sans-serif",
  serif: "var(--font-source-serif), Georgia, 'Times New Roman', serif",
  plex: "var(--font-plex-sans), ui-sans-serif, system-ui, sans-serif",
  mono: "var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace",
  display: "var(--font-display), var(--font-jakarta), ui-sans-serif, system-ui, sans-serif",
};
const BODY_FONTS = { plex: HEADING_FONTS.plex, jakarta: HEADING_FONTS.jakarta };
const RADIUS = { sharp: "0px", soft: "0.875rem", round: "1.75rem" };
const BUTTON_RADIUS = { sharp: "0px", soft: "0.5rem", round: "9999px" };

/** Rough luminance of a hex colour, to pick the browser's light or dark scrollbars and form controls. */
function isDark(hex: string) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return false;
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
}

/**
 * The conference's theme as CSS variables on its wrapper. It overrides the site tokens (--primary,
 * --background, --font-heading…) so Tailwind classes like bg-primary and the global heading rule follow it.
 */
export function themeStyle(t: SiteTheme): CSSProperties {
  return {
    "--background": t.background,
    "--foreground": t.text,
    "--card": t.surface,
    "--card-foreground": t.text,
    "--popover": t.background,
    "--popover-foreground": t.text,
    "--primary": t.primary,
    "--primary-foreground": t.onPrimary,
    "--secondary": t.surface,
    "--secondary-foreground": t.text,
    "--muted": t.surface,
    "--muted-foreground": t.mutedText,
    "--accent": `color-mix(in srgb, ${t.primary} 12%, ${t.background})`,
    "--accent-foreground": t.text,
    "--border": `color-mix(in srgb, ${t.text} 14%, transparent)`,
    "--ring": t.primary,
    "--font-heading": HEADING_FONTS[t.headingFont] ?? HEADING_FONTS.jakarta,
    "--cs-accent": t.accent,
    "--cs-dark": t.dark,
    "--cs-on-dark": t.onDark,
    "--cs-radius": RADIUS[t.corners] ?? RADIUS.soft,
    "--cs-btn-radius": BUTTON_RADIUS[t.corners] ?? BUTTON_RADIUS.soft,
    fontFamily: BODY_FONTS[t.bodyFont] ?? BODY_FONTS.plex,
    colorScheme: isDark(t.background) ? "dark" : "light",
    backgroundColor: t.background,
    color: t.text,
  } as CSSProperties;
}

export const sectionLabel = (c: SiteConference, id: SiteSectionId) => c.labels?.[id] || SITE_SECTION_LABELS[id];

/** The numbers band: the editor's numbers, or a few facts the page already knows (never invented ones). */
export function statsOf(c: SiteConference, s: ConferenceSettings) {
  if (c.stats.length) return c.stats;
  return [
    c.sessions.length && { value: String(c.sessions.length), label: "Scientific sessions" },
    s.abstracts.categories.length && { value: String(s.abstracts.categories.length), label: "Presentation formats" },
    c.whoShouldAttend.length && { value: String(c.whoShouldAttend.length), label: "Professions" },
    /hybrid/i.test(c.format) && { value: "Hybrid", label: "In person & online" },
  ].filter(Boolean) as { value: string; label: string }[];
}

/** Sections in the editor's order, without duplicates, unknown ids, or sections that have nothing to show. */
export function visibleSections(c: SiteConference, s: ConferenceSettings): SiteSectionId[] {
  const has: Record<SiteSectionId, boolean> = {
    about: Boolean(c.about),
    stats: statsOf(c, s).length > 1,
    whyAttend: c.whyAttend.length > 0,
    sessions: c.sessions.length > 0,
    speakers: c.speakers.length > 0,
    audience: c.whoShouldAttend.length > 0,
    gallery: c.gallery.length > 0,
    testimonials: c.testimonials.length > 0,
    abstracts: s.abstracts.categories.length > 0,
    registration: s.registration.inPerson.length + s.registration.virtual.length > 0,
    sponsors: c.sponsors.length > 0,
    venue: Boolean(c.venue?.name || c.venue?.address || c.venue?.text),
    downloads: c.downloads.some((d) => d.url),
    faq: s.faqs.length > 0,
    dates: c.importantDates.length > 0,
    committee: c.committee.length > 0,
    program: c.program.length > 0,
    videos: c.videos.some((v) => youtubeId(v.url)),
    accommodation: Boolean(c.accommodation?.title || c.accommodation?.text),
    editions: c.pastEditions.length > 0,
    welcome: Boolean(c.welcome?.message),
    awards: c.awards.length > 0,
    pricing: c.pricing.length > 0,
    next: Boolean(c.nextEdition?.title || c.nextEdition?.url),
  };
  // A concluded edition has no registration or deadlines to show.
  if (c.status === "concluded") has.registration = has.pricing = has.dates = has.abstracts = has.faq = false;
  return [...new Set(c.layout.sections)].filter((id): id is SiteSectionId => id in has && has[id]);
}

/** The video id of a YouTube link (watch, youtu.be, shorts or embed), or "" if it is not one. */
export function youtubeId(url: string) {
  const m = url?.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  return m ? m[1] : "";
}

/** These lead the menu, in this order; the other sections follow under "More". */
const PRIMARY_LINKS: SiteSectionId[] = ["about", "program", "speakers", "abstracts", "registration"];
const NOT_IN_MENU: SiteSectionId[] = ["stats", "whyAttend", "audience", "welcome", "next"];

/** Menu entries: the key sections first, then the rest in page order. */
export function navLinks(c: SiteConference, s: ConferenceSettings) {
  const ids = visibleSections(c, s).filter((id) => !NOT_IN_MENU.includes(id));
  const ordered = [...PRIMARY_LINKS.filter((id) => ids.includes(id)), ...ids.filter((id) => !PRIMARY_LINKS.includes(id))];
  return ordered.map((id) => ({ href: `#${id}`, label: sectionLabel(c, id) }));
}
