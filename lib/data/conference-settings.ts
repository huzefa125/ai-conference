// Shared conference content, edited in Sanity as "Conference settings" (one document).
// This file is the built-in fallback: the site uses it field by field when Sanity leaves something empty.
import { ABSTRACTS, FAQS, REGISTRATION } from "./conference-common";
import { CONFERENCES } from "./conferences";

const flagship = CONFERENCES[0];

export const CONFERENCE_SETTINGS = {
  /** The flagship event card (navbar dropdown and the top of /conferences). */
  flagship: {
    label: "Flagship",
    name: flagship.name,
    summary: flagship.summary,
    dates: flagship.dates,
    city: flagship.city,
    image: flagship.image,
    href: flagship.href,
  },
  /** Heading and intro of the /conferences page. */
  intro: {
    title: "Conferences",
    text: "Medical and health-sciences conferences for the people delivering and studying care. Each one is hybrid, with scientific sessions, workshops and an open call for abstracts.",
  },
  /** Shown on every conference page. */
  abstracts: { why: ABSTRACTS.why, categories: ABSTRACTS.categories },
  registration: { inPerson: REGISTRATION.inPerson, virtual: REGISTRATION.virtual },
  faqs: FAQS,
};

export type ConferenceSettings = typeof CONFERENCE_SETTINGS;
