// Each conference page (/conferences/<slug>) is its own mini website, separate from the Atlas site: its own
// header, hero, footer, colours and fonts. All conference sites share ONE design (Sanity: "Conference settings
// → Design"); a conference can override single values in its own "Theme & layout" tab, which is empty by default.
import { EXPERIENCE, FOOTER, SPONSORS } from "./site";
import { AWARDS, IMPORTANT_DATES, ORGANIZER, VENUE } from "./conference-common";
import { SPEAKERS } from "./speakers";

export type SiteSectionId =
  | "about"
  | "stats"
  | "whyAttend"
  | "sessions"
  | "speakers"
  | "audience"
  | "gallery"
  | "testimonials"
  | "abstracts"
  | "registration"
  | "sponsors"
  | "venue"
  | "downloads"
  | "faq"
  | "dates"
  | "committee"
  | "program"
  | "videos"
  | "accommodation"
  | "editions"
  | "welcome"
  | "awards"
  | "pricing"
  | "next";

/** Default order. Sections with no content are hidden, so a new conference only shows what it has. */
export const SITE_SECTION_IDS: SiteSectionId[] = [
  "about",
  "welcome",
  "stats",
  "dates",
  "downloads",
  "program",
  "sessions",
  "speakers",
  "committee",
  "whyAttend",
  "audience",
  "abstracts",
  "awards",
  "pricing",
  "registration",
  "venue",
  "accommodation",
  "gallery",
  "videos",
  "testimonials",
  "sponsors",
  "editions",
  "next",
  "faq",
];

/** Default menu labels and section headings. Editors can rename any of them per conference. */
export const SITE_SECTION_LABELS: Record<SiteSectionId, string> = {
  about: "About",
  stats: "Highlights",
  whyAttend: "Why attend",
  sessions: "Sessions",
  speakers: "Speakers",
  audience: "Who attends",
  gallery: "Gallery",
  testimonials: "Testimonials",
  abstracts: "Abstracts",
  registration: "Registration",
  sponsors: "Sponsors",
  venue: "Venue",
  downloads: "Downloads",
  faq: "FAQ",
  dates: "Important dates",
  committee: "Committee",
  program: "Programme",
  videos: "Video reviews",
  accommodation: "Accommodation",
  editions: "Past editions",
  welcome: "Welcome",
  awards: "Awards",
  pricing: "Fees",
  next: "Next edition",
};

export type HeadingFont = "jakarta" | "serif" | "plex" | "mono" | "display";
export type BodyFont = "plex" | "jakarta";
export type HeaderVariant = "classic" | "centered" | "dark";
export type HeroVariant = "split" | "centered" | "fullbleed";
export type FooterVariant = "columns" | "band" | "minimal";
export type Corners = "sharp" | "soft" | "round";

export interface SiteTheme {
  /** Buttons, links, highlights. */
  primary: string;
  /** Text on primary buttons. */
  onPrimary: string;
  /** Second colour: small labels, dots, accent bars. */
  accent: string;
  /** Page background. */
  background: string;
  /** Alternate section bands and cards. */
  surface: string;
  /** Main text. */
  text: string;
  /** Secondary text. */
  mutedText: string;
  /** Dark blocks: dark header, footer, full-bleed hero overlay. */
  dark: string;
  /** Text on dark blocks. */
  onDark: string;
  headingFont: HeadingFont;
  bodyFont: BodyFont;
  corners: Corners;
}

/** The design and extra-content fields every conference has, on top of its page text. */
export interface ConferenceSiteFields {
  /** e.g. "6th Edition". */
  edition: string;
  /** e.g. 2025. 0 when not set. */
  year: number;
  /** Optional logo for the header (otherwise the short name is shown as text). */
  logo: string;
  /** Overrides of the shared design for this conference only. Usually empty. */
  theme: Partial<SiteTheme>;
  layout: Partial<SiteLayout>;
  labels: Partial<Record<SiteSectionId, string>>;
  /** Header button. Empty uses "Register" (upcoming) or "Get notified" (concluded). */
  cta: { label: string; href: string };
  aboutTitle: string;
  /** The organiser credited on the page (e.g. a partner who ran the event) and a link to its original site. */
  partner: { name: string; url: string };
  /** Thin bar above the header. Empty shows "Hybrid event…" for hybrid conferences. */
  announcement: string;
  welcome: { title: string; message: string; name: string; role: string; photo: string };
  awards: { title: string; text: string }[];
  pricing: { name: string; price: string; note: string; features: string[]; highlighted: boolean }[];
  nextEdition: { title: string; dates: string; city: string; url: string };
  stats: { value: string; label: string }[];
  speakers: { name: string; role: string; affiliation: string; country: string; photo: string }[];
  committee: { name: string; role: string; affiliation: string; country: string; photo: string }[];
  program: { kind: string; mode: string; title: string; presenter: string; affiliation: string; country: string; day: string; time: string }[];
  importantDates: { label: string; date: string }[];
  videos: { title: string; url: string }[];
  accommodation: { title: string; text: string; link: string; image: string };
  pastEditions: { title: string; dates: string; city: string; url: string; image: string }[];
  gallery: { url: string; caption: string }[];
  testimonials: { quote: string; name: string; role: string }[];
  sponsors: { name: string; logo: string; href: string }[];
  venue: { name: string; address: string; text: string; image: string; mapUrl: string };
  downloads: { label: string; url: string; cover: string }[];
  footer: { about: string; email: string; phone: string; whatsapp: string; address: string; socials: { label: string; href: string }[] };
}

/** Header, hero, footer and section order of a conference site. */
export interface SiteLayout {
  header: HeaderVariant;
  hero: HeroVariant;
  footer: FooterVariant;
  sections: SiteSectionId[];
}

/* Shared design ----------------------------------------------------------------------------------------
 * Every conference site uses the same design, edited once in Sanity under "Conference settings → Design".
 * This is its built-in fallback. A conference can still override single values in its own "Theme & layout"
 * tab (left empty by default). */

export const SHARED_SITE_DESIGN: { theme: SiteTheme; layout: SiteLayout } = {
  // Clean and light: white page, one teal colour, soft corners.
  theme: {
    primary: "#0f766e",
    onPrimary: "#ffffff",
    accent: "#0d9488",
    background: "#ffffff",
    surface: "#f5f8f8",
    text: "#0f1f1c",
    mutedText: "#55625f",
    dark: "#0b2a2f",
    onDark: "#effaf8",
    headingFont: "jakarta",
    bodyFont: "plex",
    corners: "soft",
  },
  layout: { header: "classic", hero: "split", footer: "columns", sections: SITE_SECTION_IDS },
};

/** A conference's own design: the shared design with the conference's overrides on top (empty values ignored). */
export function resolveDesign(
  shared: { theme: SiteTheme; layout: SiteLayout },
  own: { theme?: Partial<SiteTheme>; layout?: Partial<SiteLayout> },
): { theme: SiteTheme; layout: SiteLayout } {
  const pick = <T extends object>(o: Partial<T> | undefined) =>
    Object.fromEntries(Object.entries(o ?? {}).filter(([, v]) => v !== "" && v != null && !(Array.isArray(v) && v.length === 0))) as Partial<T>;
  return { theme: { ...shared.theme, ...pick(own.theme) }, layout: { ...shared.layout, ...pick(own.layout) } };
}

/* Built-in content -------------------------------------------------------------------------------------
 * So every conference page shows its full set of sections from day one. Built only from content the project
 * already has (the conference's own sessions, the shared texts in conference-common.ts, the partner logos and
 * stand-in photos). Names, dates and fees that are not known yet read "To be announced"; nothing is invented.
 * Testimonials stay empty on purpose: only real, permissioned quotes belong there. */

const TBA = "To be announced";
const KINDS = ["Keynote", "Oral", "Workshop", "Oral", "Poster"];
const COMMITTEE_ROLES = ["Conference Chair", "Scientific Programme Chair", "Abstract Review Lead", "Young Researcher Forum Lead", "Organising Committee", "Organising Committee"];
const GALLERY = [
  ...EXPERIENCE.map((e) => ({ url: e.url, caption: e.title })),
  { url: "/images/stage.jpg", caption: "Plenary hall" },
  { url: "/images/panel.jpg", caption: "Panel discussion" },
  { url: "/images/lecture.jpg", caption: "Scientific session" },
];

type Seed = { name: string; field?: string; dates?: string; city?: string; sessions?: { title: string }[] };

/** Built-in values for a conference's own fields: no design overrides, sections filled from shared content. */
export function defaultSiteFields(c: Seed): ConferenceSiteFields {
  const sessions = c.sessions ?? [];
  const perDay = Math.ceil(sessions.length / 3) || 1;
  const field = c.field ? c.field.toLowerCase() : "health";
  return {
    edition: "",
    year: 0,
    logo: "",
    theme: {},
    layout: {},
    labels: {},
    cta: { label: "", href: "" },
    aboutTitle: "",
    partner: { name: "", url: "" },
    announcement: "",
    welcome: {
      title: "",
      message: `On behalf of the organising committee, welcome to the ${c.name}.

This hybrid conference brings together ${field} professionals, researchers, educators and students to share new evidence, present their work and build collaborations, in person and online. We look forward to welcoming you.`,
      name: "The Organising Committee",
      role: ORGANIZER,
      photo: "",
    },
    awards: AWARDS.list,
    pricing: [],
    nextEdition: { title: "", dates: "", city: "", url: "" },
    stats: [],
    // Shared stand-in portraits, as on the home page. Replace with the confirmed speakers.
    speakers: SPEAKERS.map((x) => ({ name: "Speaker to be announced", role: x.role, affiliation: x.company, country: "", photo: x.photo ?? "" })),
    committee: COMMITTEE_ROLES.map((role) => ({ name: TBA, role, affiliation: "", country: "", photo: "" })),
    // The conference's own sessions, spread over three days.
    program: sessions.map((x, i) => ({
      kind: i === 0 ? "Keynote" : KINDS[i % KINDS.length],
      mode: "",
      title: x.title,
      presenter: "Speaker to be announced",
      affiliation: "",
      country: "",
      day: `Day ${Math.floor(i / perDay) + 1}`,
      time: "",
    })),
    importantDates: IMPORTANT_DATES.map((label) => ({ label, date: label === "Conference dates" && c.dates ? c.dates : TBA })),
    videos: [],
    accommodation: { title: "Delegate accommodation", text: `${VENUE.text} ${VENUE.scam}`, link: "", image: "" },
    pastEditions: [],
    gallery: GALLERY,
    testimonials: [],
    sponsors: SPONSORS.flatMap((t) => t.slots).map((x) => ({ name: x.name, logo: x.logo ?? "", href: "" })),
    venue: { name: c.city || "Venue to be announced", address: c.city ?? "", text: VENUE.text, image: "/images/hall.jpg", mapUrl: "" },
    downloads: [],
    footer: { about: `The ${c.name} is organised by ${ORGANIZER}.`, email: FOOTER.email, phone: "", whatsapp: "", address: "", socials: [] },
  };
}
