import type { SiteContent } from "./content-local";

/*
 * What is sent to the browser. Every page carries this data twice (HTML + React payload), so each page gets
 * only what its client components read: long texts such as post bodies stay on the server.
 */

const lightPosts = (c: SiteContent) => c.posts.slice(0, 3).map((p) => ({ ...p, body: [] }));
const lightConferences = (c: SiteContent) =>
  c.conferences
    .filter((x) => x.published)
    .map(({ slug, name, published, group, groupIcon }) => ({ slug, name, published, group, groupIcon })) as SiteContent["conferences"];

/** For every page: the navbar, footer, FAQ and contact form. */
export function sharedClientContent(c: SiteContent): Partial<SiteContent> {
  return {
    conferences: lightConferences(c),
    conferenceSettings: { flagship: c.conferenceSettings.flagship } as SiteContent["conferenceSettings"],
    posts: lightPosts(c),
    footer: c.footer,
    faqs: c.faqs,
    contact: c.contact,
  };
}

/** Extra data for the home page sections. */
export function homeClientContent(c: SiteContent): Partial<SiteContent> {
  const { agenda, trackLabels, cfp, experience, speakers, venue, highlights, sponsors, howItWorks, tickets, travel, whyAttend } = c;
  return { agenda, trackLabels, cfp, experience, speakers, venue, highlights, sponsors, howItWorks, tickets, travel, whyAttend };
}
