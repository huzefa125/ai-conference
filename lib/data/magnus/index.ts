// Real past conferences from our partner Magnus Group (published with their written permission; shown
// without a partner credit at the owner's request).
// Data collected from each conference's own 2026 page; the batch-*.json files hold it as read, and this
// file turns it into the site's Conference shape. Sanity remains the place to edit: `npm run sanity:push`
// copies these into Sanity, after which editors change them in the Studio.
import type { GroupIcon } from "../conference-groups";
import type { Conference } from "../conference-pages";
import { defaultSiteFields } from "../conference-site";
import b1 from "./batch-1.json";
import b2 from "./batch-2.json";
import b3 from "./batch-3.json";
import b4 from "./batch-4.json";
import b5 from "./batch-5.json";
import b6 from "./batch-6.json";

type Person = { name: string; affiliation: string; country: string; photo: string };
type Raw = {
  slug: string;
  sourceUrl: string;
  name: string;
  shortName: string;
  field: string;
  edition: string;
  year: number;
  dates: string;
  city: string;
  venueName: string;
  venueAddress: string;
  hybrid: boolean | null;
  tagline: string;
  about: string;
  heroImage: string;
  logo: string;
  sessions: { title: string; text: string }[];
  whyAttend: string[];
  whoShouldAttend: string[];
  program: { kind: string; mode: string; title: string; presenter: string; affiliation: string; country: string }[];
  committee: Person[];
  speakers: Person[];
  gallery: { url: string; caption: string }[];
  videos: { title: string; url: string }[];
  downloads: { label: string; url: string; cover: string }[];
  pastEditions: { title: string; dates: string; city: string; url: string }[];
  nextEdition: { title: string; dates: string; city: string; url: string };
  contact: { email: string; phone: string; whatsapp: string };
};

/** Field groups for /conferences and the menu, in display order. */
const GROUPS: { title: string; icon: GroupIcon; slugs: string[] }[] = [
  { title: "Nursing", icon: "stethoscope", slugs: ["nursing-world-2026", "nursing-research-singapore-2026"] },
  { title: "Public Health & Prevention", icon: "activity", slugs: ["public-health-2026", "infectious-diseases-2026", "vaccines-2026", "nutrition-2026"] },
  { title: "Brain & Mind", icon: "brain", slugs: ["neurology-2026", "addiction-psychiatry-2026"] },
  { title: "Cancer & Oncology", icon: "ribbon", slugs: ["cancer-immuno-oncology-2026", "clinical-oncology-2026"] },
  { title: "Children's Health", icon: "baby", slugs: ["pediatrics-neonatology-2026"] },
  {
    title: "Clinical Specialties",
    icon: "heart-pulse",
    slugs: ["diabetes-endocrinology-2026", "obesity-2026", "cardiology-2026", "ophthalmology-2026", "dental-2026", "gastroenterology-2026"],
  },
];

const ALL = [...b1, ...b2, ...b3, ...b4, ...b5, ...b6] as Raw[];

/** "Presentation (Day 1)" / "Day 2 presentation" / "Keynote Presentation" → kind + day. */
function splitKind(kind: string) {
  const day = kind.match(/Day\s*(\d)/i);
  const clean = kind
    .replace(/\(?,?\s*Day\s*\d\)?/i, "")
    .replace(/\bpresentation\b/i, "")
    .trim();
  return { kind: clean || "Presentation", day: day ? `Day ${day[1]}` : "" };
}

function toConference(r: Raw, order: number): Conference {
  const g = GROUPS.find((x) => x.slugs.includes(r.slug)) ?? GROUPS[GROUPS.length - 1];
  const place = r.city || "Online";
  const base = defaultSiteFields({ name: r.name, field: r.field, dates: r.dates, city: r.city, sessions: r.sessions });
  const description = r.about.length > 155 ? `${r.about.slice(0, 152).replace(/\s+\S*$/, "")}…` : r.about;

  return {
    ...base,
    slug: r.slug,
    name: r.name,
    shortName: r.shortName,
    field: r.field,
    tagline: r.tagline,
    dates: r.dates,
    city: place,
    format: r.hybrid ? "Hybrid: in person and online" : r.city ? "In person" : "Virtual",
    status: "concluded",
    image: r.heroImage || r.gallery[0]?.url || "/images/hall.jpg",
    seo: {
      title: `${r.name} ${r.year} | ${r.edition}, ${place}`,
      description,
      keywords: [r.field, `${r.field} conference ${r.year}`, r.shortName, place].filter(Boolean),
    },
    about: r.about,
    whyAttend: r.whyAttend,
    whoShouldAttend: r.whoShouldAttend,
    sessions: r.sessions,
    published: true,
    group: g.title,
    groupIcon: g.icon,
    order,

    edition: r.edition,
    year: r.year,
    // Their logo files are for the upcoming edition, so the header uses the text brand instead.
    logo: "",
    cta: r.nextEdition.url ? { label: "Next edition", href: r.nextEdition.url } : base.cta,
    // A past edition: no welcome note, deadlines, accommodation or our own partner logos.
    welcome: { title: "", message: "", name: "", role: "", photo: "" },
    importantDates: [],
    accommodation: { title: "", text: "", link: "", image: "" },
    sponsors: [],
    speakers: r.speakers.map((p) => ({ name: p.name, role: "", affiliation: p.affiliation, country: p.country, photo: p.photo })),
    committee: r.committee.map((p) => ({ name: p.name, role: "", affiliation: p.affiliation, country: p.country, photo: p.photo })),
    program: r.program.map((p) => ({ ...splitKind(p.kind), mode: p.mode, title: p.title, presenter: p.presenter, affiliation: p.affiliation, country: p.country, time: "" })),
    gallery: r.gallery.length ? r.gallery : base.gallery,
    videos: r.videos,
    downloads: r.downloads,
    pastEditions: r.pastEditions.map((e) => ({ ...e, image: "" })),
    nextEdition: r.nextEdition,
    venue: {
      name: r.venueName || place,
      address: r.venueAddress && r.venueAddress !== place ? r.venueAddress : r.venueName ? place : "",
      text: "",
      image: "",
      mapUrl: "",
    },
    footer: {
      about: r.tagline || `${r.edition} · ${r.dates} · ${place}`,
      email: r.contact.email,
      phone: r.contact.phone,
      whatsapp: r.contact.whatsapp,
      address: "",
      socials: [],
    },
  };
}

const ORDERED = GROUPS.flatMap((g) => g.slugs)
  .map((slug) => ALL.find((r) => r.slug === slug))
  .filter((r): r is Raw => Boolean(r));

export const MAGNUS_CONFERENCES: Conference[] = ORDERED.map((r, i) => toConference(r, (i + 1) * 10));
