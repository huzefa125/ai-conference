// Shared conference content, edited in Sanity as "Conference settings" (one document).
// This file is the built-in fallback: the site uses it field by field when Sanity leaves something empty.
import { ABSTRACTS, FAQS, REGISTRATION } from "./conference-common";
import { CONFERENCES } from "./conferences";
import { SHARED_SITE_DESIGN } from "./conference-site";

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
    text: "Our medical and health-sciences conferences: speakers, scientific programmes, photos and abstract books from each edition. Every conference opens as its own site.",
  },
  /** Shown on every conference page. */
  abstracts: { why: ABSTRACTS.why, categories: ABSTRACTS.categories, guidelines: ABSTRACTS.guidelines, review: ABSTRACTS.review },
  registration: {
    inPerson: REGISTRATION.inPerson,
    virtual: REGISTRATION.virtual,
    categories: REGISTRATION.categories,
    tiers: REGISTRATION.tiers,
    payment: REGISTRATION.payment,
    groups: REGISTRATION.groups,
    cancellation: REGISTRATION.cancellation,
  },
  faqs: FAQS,
  /** The one design every conference site uses (colours, fonts, header, hero, footer, section order). */
  design: SHARED_SITE_DESIGN,
};

export type ConferenceSettings = typeof CONFERENCE_SETTINGS;
