// Conference pages at /conferences/[slug]: the content types, and the built-in list of conferences.
// The live content is edited in Sanity; this list is its fallback and what `npm run sanity:push` loads.
import type { GroupIcon } from "./conference-groups";
import type { ConferenceSiteFields } from "./conference-site";
import { MAGNUS_CONFERENCES } from "./magnus";
import { PRECISION_CONFERENCES } from "./precision";
export type { GroupIcon };

export interface ConferenceSession {
  title: string;
  text: string;
}

export interface ConferencePage {
  slug: string;
  /** Full conference name, e.g. "Neurology World Conference". */
  name: string;
  /** Short label for the header and buttons, e.g. "NWC 2026". */
  shortName: string;
  /** Field, shown as the eyebrow, e.g. "Neurology". */
  field: string;
  /** Theme line shown under the name. */
  tagline: string;
  /** Leave empty until confirmed: the page shows "To be announced". */
  dates: string;
  city: string;
  format: string;
  /** "concluded" shows the page as a past edition (recap, no registration); default is upcoming. */
  status?: "upcoming" | "concluded";
  image: string;
  seo: { title: string; description: string; keywords: string[] };
  about: string;
  whyAttend: string[];
  whoShouldAttend: string[];
  sessions: ConferenceSession[];
}

/**
 * A conference as stored in Sanity: the page content plus its published flag, field group, icon, sort order,
 * and its own site design (theme, layout, header/hero/footer) with optional extra sections.
 */
export type Conference = ConferencePage & ConferenceSiteFields & { published: boolean; group: string; groupIcon: GroupIcon; order: number };

/**
 * Built-in fallback for the Sanity conference documents (and what the seeder pushes): the real past
 * conferences from our partners Magnus Group (lib/data/magnus) and Precision Global Conferences (lib/data/precision).
 */
export const LOCAL_CONFERENCES: Conference[] = [...MAGNUS_CONFERENCES, ...PRECISION_CONFERENCES];

export { groupId, groupConferences } from "./conference-groups";
