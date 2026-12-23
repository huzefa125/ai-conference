// Turns partner conference data (as collected from each conference's own website, see lib/data/magnus and
// lib/data/precision) into the site's Conference shape, with each conference's own look: colours from its
// real logo, and its own header/hero/footer, heading font and corners.
import type { GroupIcon } from "./conference-groups";
import type { Conference } from "./conference-pages";
import { defaultSiteFields, type SiteLayout, type SiteTheme } from "./conference-site";

type Person = { name: string; affiliation?: string; country?: string; photo?: string };
export type RawPartnerConference = {
  slug: string;
  sourceUrl?: string;
  name: string;
  shortName?: string;
  field?: string;
  edition?: string;
  year: number;
  dates?: string;
  city?: string;
  venueName?: string;
  venueAddress?: string;
  hybrid?: boolean | null;
  /** Forces a hero layout, e.g. "split" when the only hero image is a promo banner with its own text. */
  heroLayout?: SiteLayout["hero"];
  tagline?: string;
  about?: string;
  heroImage?: string;
  logo?: string;
  sessions?: { title: string; text?: string }[];
  whyAttend?: string[];
  whoShouldAttend?: string[];
  program?: { kind?: string; mode?: string; title: string; presenter?: string; affiliation?: string; country?: string }[];
  committee?: Person[];
  speakers?: Person[];
  gallery?: { url: string; caption?: string }[];
  videos?: { title?: string; url: string }[];
  downloads?: { label?: string; url?: string; cover?: string }[];
  pastEditions?: { title: string; dates?: string; city?: string; url?: string }[];
  nextEdition?: { title?: string; dates?: string; city?: string; url?: string };
  contact?: { email?: string; phone?: string; whatsapp?: string };
};
export type PartnerGroup = { title: string; icon: GroupIcon; slugs: string[] };
export type BrandColors = Record<string, { primary: string; accent: string } | string | undefined>;

/* Colours ---------------------------------------------------------------------------------------------- */

const toRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (rgb: number[]) => "#" + rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
/** Mixes colour a into b by weight w (0..1). */
const mix = (a: string, b: string, w: number) => toHex(toRgb(a).map((v, i) => v * w + toRgb(b)[i] * (1 - w)));
const luminance = (h: string) => {
  const [r, g, b] = toRgb(h).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** Darkens a colour until white text on it passes WCAG AA (4.5:1). */
function readableWithWhite(h: string) {
  let c = h;
  for (let i = 0; i < 12 && 1.05 / (luminance(c) + 0.05) < 4.5; i++) c = mix(c, "#000000", 0.9);
  return c;
}

function brandTheme(colors: BrandColors, slug: string, i: number): Partial<SiteTheme> {
  const b = colors[slug];
  if (!b || typeof b === "string" || !b.primary) return {};
  const primary = readableWithWhite(b.primary);
  const fonts: SiteTheme["headingFont"][] = ["jakarta", "serif", "plex"];
  const corners: SiteTheme["corners"][] = ["soft", "round", "sharp"];
  return {
    primary,
    onPrimary: "#ffffff",
    // Accent is used for small text and lines on white, so keep it dark enough to read.
    accent: readableWithWhite(b.accent || primary),
    background: "#ffffff",
    surface: mix(primary, "#ffffff", 0.06),
    text: mix(primary, "#0b0f19", 0.12),
    mutedText: mix(primary, "#4b5563", 0.12),
    dark: mix(primary, "#05070d", 0.38),
    onDark: "#ffffff",
    headingFont: fonts[Math.floor(i / 3) % 3],
    bodyFont: i % 2 ? "jakarta" : "plex",
    corners: corners[(i + Math.floor(i / 3)) % 3],
  };
}

/** Nine header/hero/footer combinations, handed out in turn. */
function brandLayout(i: number): Partial<SiteLayout> {
  const headers: SiteLayout["header"][] = ["classic", "dark", "centered"];
  const heroes: SiteLayout["hero"][] = ["split", "fullbleed", "centered"];
  const footers: SiteLayout["footer"][] = ["columns", "band", "minimal"];
  const r = Math.floor(i / 3);
  return { header: headers[i % 3], hero: heroes[(i + r) % 3], footer: footers[(i + 2 * r) % 3] };
}

/* Clean-up --------------------------------------------------------------------------------------------- */

/** "Presentation (Day 1)" / "Day 2 presentation" / "Keynote Presentation" → kind + day. */
function splitKind(kind = "") {
  const day = kind.match(/Day\s*(\d)/i);
  const clean = kind
    .replace(/\(?,?\s*Day\s*\d\)?/i, "")
    .replace(/\bpresentation\b/i, "")
    .trim();
  return { kind: clean || "Presentation", day: day ? `Day ${day[1]}` : "" };
}

/** Drops placeholder portraits: default images, and any photo the source reused for several people. */
function cleanPhotos(people: Person[]) {
  const owners = new Map<string, Set<string>>();
  for (const p of people) if (p.photo) owners.set(p.photo, (owners.get(p.photo) ?? new Set()).add(p.name));
  return (p: Person) => (!p.photo || /default/i.test(p.photo) || (owners.get(p.photo)?.size ?? 0) > 1 ? "" : p.photo);
}

/** "https://api.whatsapp.com/send?phone=+15715561014" → "+15715561014". */
const whatsappNumber = (v = "") => {
  const digits = v.replace(/^.*phone=/, "").replace(/[^\d+]/g, "");
  return digits.length >= 8 ? digits : "";
};

/* Build ------------------------------------------------------------------------------------------------ */

function toConference(r: RawPartnerConference, group: PartnerGroup, order: number, look: number, colors: BrandColors): Conference {
  const place = r.city || "Online";
  const sessions = (r.sessions ?? []).map((s) => ({ title: s.title, text: s.text ?? "" }));
  const base = defaultSiteFields({ name: r.name, field: r.field, dates: r.dates, city: r.city, sessions });
  const about = r.about ?? "";
  const description = about.length > 155 ? `${about.slice(0, 152).replace(/\s+\S*$/, "")}…` : about;
  const people = [...(r.speakers ?? []), ...(r.committee ?? [])];
  const photo = cleanPhotos(people);
  const person = (p: Person) => ({ name: p.name, role: "", affiliation: p.affiliation ?? "", country: p.country ?? "", photo: photo(p) });
  const gallery = (r.gallery ?? []).map((g) => ({ url: g.url, caption: g.caption ?? "" }));
  const next = { title: "", dates: "", city: "", url: "", ...r.nextEdition };
  const edition = r.edition ?? "";

  return {
    ...base,
    slug: r.slug,
    name: r.name,
    shortName: r.shortName || r.name,
    field: r.field ?? "",
    tagline: r.tagline ?? "",
    dates: r.dates ?? "",
    city: place,
    format: r.hybrid ? "Hybrid: in person and online" : r.city && r.city !== "Online" ? "In person" : "Virtual",
    status: "concluded",
    image: r.heroImage || gallery[0]?.url || "/images/hall.jpg",
    seo: {
      // Kept short so search results don't cut it off: name, year and the city alone ("Boston", not "Boston, Massachusetts, USA").
      title: `${r.name} ${r.year} | ${place.split(",")[0].trim()}`,
      description,
      keywords: [r.field ?? "", `${r.field ?? ""} conference ${r.year}`, r.shortName ?? "", place].filter(Boolean),
    },
    about,
    whyAttend: r.whyAttend ?? [],
    whoShouldAttend: r.whoShouldAttend ?? [],
    sessions,
    published: true,
    group: group.title,
    groupIcon: group.icon,
    order,

    edition,
    year: r.year,
    theme: brandTheme(colors, r.slug, look),
    layout: { ...brandLayout(look), ...(r.heroLayout ? { hero: r.heroLayout } : {}) },
    // Partner logo files are often for the upcoming edition, so the header uses the text brand instead.
    logo: "",
    cta: next.url ? { label: "Next edition", href: next.url } : base.cta,
    // A past edition: no welcome note, deadlines, accommodation or our own partner logos.
    welcome: { title: "", message: "", name: "", role: "", photo: "" },
    importantDates: [],
    accommodation: { title: "", text: "", link: "", image: "" },
    sponsors: [],
    speakers: (r.speakers ?? []).map(person),
    committee: (r.committee ?? []).map(person),
    program: (r.program ?? []).map((p) => ({
      ...splitKind(p.kind),
      mode: p.mode ?? "",
      title: p.title,
      presenter: p.presenter ?? "",
      affiliation: p.affiliation ?? "",
      country: p.country ?? "",
      time: "",
    })),
    gallery: gallery.length ? gallery : base.gallery,
    videos: (r.videos ?? []).map((v) => ({ title: v.title ?? "", url: v.url })),
    // A book or programme without its own PDF link points to the conference's past-conferences page.
    downloads: (r.downloads ?? [])
      .map((d) => ({ label: d.label ?? "Download", url: d.url || r.sourceUrl || "", cover: d.cover ?? "" }))
      .filter((d) => d.url),
    pastEditions: (r.pastEditions ?? []).map((e) => ({ title: e.title, dates: e.dates ?? "", city: e.city ?? "", url: e.url ?? "", image: "" })),
    nextEdition: next,
    venue: {
      name: r.venueName || place,
      address: r.venueAddress && r.venueAddress !== place ? r.venueAddress : r.venueName ? place : "",
      text: "",
      image: "",
      mapUrl: "",
    },
    footer: {
      about: r.tagline || [edition, r.dates, place].filter(Boolean).join(" · "),
      email: r.contact?.email ?? "",
      phone: r.contact?.phone ?? "",
      whatsapp: whatsappNumber(r.contact?.whatsapp),
      address: "",
      socials: [],
    },
  };
}

/**
 * Conferences in group order. `orderStart` places them after another partner's list; `lookOffset` shifts
 * the layout rotation so the two lists don't repeat each other's looks.
 */
export function buildPartnerConferences(raw: RawPartnerConference[], groups: PartnerGroup[], colors: BrandColors, orderStart = 0, lookOffset = 0) {
  const ordered = groups.flatMap((g) => g.slugs.map((slug) => ({ g, r: raw.find((x) => x.slug === slug) }))).filter((x) => x.r);
  return ordered.map(({ g, r }, i) => toConference(r as RawPartnerConference, g, orderStart + (i + 1) * 10, i + lookOffset, colors));
}
