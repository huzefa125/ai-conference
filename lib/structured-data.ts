// Structured data (schema.org JSON-LD) for every page, in one place. Pages render it with <JsonLd>.
// Rule: nothing is invented. A fact the content does not have (a date, a city, a price) is left out, and
// markup that needs it (an Event without a parseable date) is not output at all.
import type { Conference } from "@/lib/data/conference-pages";
import { ORGANIZATION_ID, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";

const CONTEXT = "https://schema.org";
const WEBSITE_ID = `${SITE_URL}/#website`;

type Crumb = { name: string; path: string };

export function breadcrumbs(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: absoluteUrl(x.path) })),
  };
}

/** Several nodes in one script tag. */
export const graph = (...nodes: (object | null | false | undefined)[]) => ({ "@context": CONTEXT, "@graph": nodes.filter(Boolean) });

/** The organization and website, on every page (root layout). */
export function siteGraph() {
  return graph(
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: absoluteUrl("/icon-512.png"),
      description: "International conference and scientific events organization connecting healthcare professionals, researchers, academics and industry leaders.",
      areaServed: "US",
    },
    { "@type": "WebSite", "@id": WEBSITE_ID, name: SITE_NAME, url: SITE_URL, inLanguage: "en-US", publisher: { "@id": ORGANIZATION_ID } },
  );
}

/* Dates ------------------------------------------------------------------------------------------------ */

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const pad = (n: number) => String(n).padStart(2, "0");
const month = (s: string) => MONTHS.indexOf(s.slice(0, 3).toLowerCase()) + 1;

/**
 * Turns the human dates the content uses into ISO dates for search engines. Handles
 * "November 12-14, 2026", "Nov 12 – Dec 2, 2026", "12-14 November 2026" and "November 12, 2026".
 * Anything else returns null, so no wrong date is ever published.
 */
export function parseDateRange(text: string): { start: string; end: string } | null {
  const t = text.replace(/[–—]/g, "-").replace(/\s+/g, " ").trim();
  // Rejects impossible days such as 30 February (Date would roll them over into the next month).
  const iso = (y: number, m: number, d: number) => (new Date(Date.UTC(y, m - 1, d)).getUTCDate() === d && m >= 1 && m <= 12 ? `${y}-${pad(m)}-${pad(d)}` : null);
  let m: RegExpMatchArray | null;
  let start: string | null = null;
  let end: string | null = null;

  // Month D(-D | - Month D), YYYY
  if ((m = t.match(/^([A-Za-z]+)\.? (\d{1,2})(?: ?- ?(?:([A-Za-z]+)\.? )?(\d{1,2}))?,? (\d{4})$/))) {
    const [, m1, d1, m2, d2, y] = m;
    start = iso(+y, month(m1), +d1);
    end = iso(+y, month(m2 || m1), +(d2 || d1));
  }
  // D(-D) Month YYYY
  else if ((m = t.match(/^(\d{1,2})(?: ?- ?(\d{1,2}))? ([A-Za-z]+)\.?,? (\d{4})$/))) {
    const [, d1, d2, mo, y] = m;
    start = iso(+y, month(mo), +d1);
    end = iso(+y, month(mo), +(d2 || d1));
  }
  return start && end && end >= start ? { start, end } : null;
}

/* Events ----------------------------------------------------------------------------------------------- */

const isOnline = (city: string) => /^(online|virtual)$/i.test(city.trim());

function attendanceMode(format: string, city: string) {
  if (/hybrid/i.test(format)) return "https://schema.org/MixedEventAttendanceMode";
  if (/virtual|online/i.test(format) || isOnline(city)) return "https://schema.org/OnlineEventAttendanceMode";
  return "https://schema.org/OfflineEventAttendanceMode";
}

/** A conference page as an Event, plus its breadcrumb trail. */
export function conferenceGraph(c: Conference) {
  const path = `/conferences/${c.slug}`;
  const url = absoluteUrl(path);
  const when = parseDateRange(c.dates);
  const online = isOnline(c.city);
  const mode = attendanceMode(c.format, c.city);
  const place = online
    ? null
    : {
        "@type": "Place",
        name: c.venue?.name && !/to be announced/i.test(c.venue.name) ? c.venue.name : c.city,
        address: { "@type": "PostalAddress", addressLocality: c.city, ...(c.venue?.address ? { streetAddress: c.venue.address } : {}) },
      };
  // The public page URL is not necessarily an online attendance URL. Do not invent one.
  const location = place;
  const performers = c.speakers
    .filter((p) => p.name && !/\[|to be announced/i.test(p.name))
    .slice(0, 25)
    .map((p) => ({ "@type": "Person", name: p.name, ...(p.affiliation ? { affiliation: { "@type": "Organization", name: p.affiliation } } : {}) }));

  // Event rich results need a start date and a location; without a parseable date, only the breadcrumb is output.
  const confirmedPlace = Boolean(c.city && !/\[|to be announced|to be confirmed|\btba\b/i.test(c.city));
  const event = when && confirmedPlace && location && /in[ -]?person|on[ -]?site|offline/i.test(c.format) && mode.includes("Offline") && c.status && {
    "@type": "Event",
    "@id": `${url}#event`,
    name: c.year && !c.name.includes(String(c.year)) ? `${c.name} ${c.year}` : c.name,
    description: c.about,
    url,
    startDate: when.start,
    endDate: when.end,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: mode,
    location,
    ...(c.image ? { image: [absoluteUrl(c.image)] } : {}),
    ...(performers.length ? { performer: performers } : {}),
    organizer: c.partner?.name
      ? { "@type": "Organization", name: c.partner.name, ...(c.partner.url ? { url: c.partner.url } : {}) }
      : { "@id": ORGANIZATION_ID },
    inLanguage: "en",
  };

  return graph(event, breadcrumbs([{ name: "Home", path: "/" }, { name: "Conferences", path: "/conferences" }, { name: c.name, path }]));
}

/**
 * The flagship summit and its FAQ. The Event node is output only once the dates parse and the city is confirmed
 * (no [PLACEHOLDER]); until then only the FAQ is published, so search engines never see an invented date or place.
 */
export function homeGraph({ summary, faqs, dates, city, venue }: { summary: string; faqs: { q: string; a: string }[]; dates?: string; city?: string; venue?: string }) {
  const confirmed = (v?: string) => !!v && !/\[|to be announced/i.test(v);
  const when = confirmed(dates) ? parseDateRange(dates!) : null;
  const [locality, region] = (city ?? "").split(",").map((x) => x.trim());
  const event = when && confirmed(city) && {
    "@type": "Event",
    "@id": `${SITE_URL}/#event`,
    name: "Atlas Global Healthcare Summit",
    description: summary,
    startDate: when.start,
    endDate: when.end,
    eventStatus: "https://schema.org/EventScheduled",
    location:
      {
        "@type": "Place",
        name: confirmed(venue) ? venue : locality,
        address: { "@type": "PostalAddress", addressLocality: locality, ...(region ? { addressRegion: region } : {}), addressCountry: "US" },
      },
    image: [absoluteUrl("/og.jpg")],
    url: SITE_URL,
    organizer: { "@id": ORGANIZATION_ID },
  };
  return graph(
    event,
    faqs.length > 0 && {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  );
}

/* Blog ------------------------------------------------------------------------------------------------- */

type Post = { slug: string; title: string; excerpt: string; date: string; image?: string; category?: string; author: { name: string; role?: string } };

export function blogPostGraph(post: Post) {
  const path = `/blog/${post.slug}`;
  const url = absoluteUrl(path);
  return graph(
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      ...(post.image ? { image: [absoluteUrl(post.image)] } : {}),
      ...(post.category ? { articleSection: post.category } : {}),
      author: /team|editorial/i.test(post.author.name) ? { "@type": "Organization", name: post.author.name } : { "@type": "Person", name: post.author.name, ...(post.author.role ? { jobTitle: post.author.role } : {}) },
      publisher: { "@id": ORGANIZATION_ID },
      isPartOf: { "@id": WEBSITE_ID },
      mainEntityOfPage: url,
      inLanguage: "en",
    },
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path }]),
  );
}

/** The blog index and the conference list as collections of links. */
export function collectionGraph({ name, path, description, items, crumbs }: { name: string; path: string; description: string; items: { name: string; path: string }[]; crumbs: Crumb[] }) {
  return graph(
    {
      "@type": "CollectionPage",
      "@id": `${absoluteUrl(path)}#page`,
      name,
      description,
      url: absoluteUrl(path),
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, url: absoluteUrl(x.path) })),
      },
    },
    breadcrumbs(crumbs),
  );
}
