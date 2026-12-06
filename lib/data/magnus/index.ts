// Real past conferences from our partner Magnus Group (published with their written permission; shown
// without a partner credit at the owner's request). Data collected from each conference's own 2026 page.
// Images and PDFs are stored locally (scripts/download-conference-assets.mjs); colours come from each logo
// (scripts/extract-brand-colors.mjs → brand-colors.json). Sanity remains the place to edit after a push.
import { buildPartnerConferences, type BrandColors, type PartnerGroup, type RawPartnerConference } from "../partner-conferences";
import brandColors from "./brand-colors.json";
import b1 from "./batch-1.json";
import b2 from "./batch-2.json";
import b3 from "./batch-3.json";
import b4 from "./batch-4.json";
import b5 from "./batch-5.json";
import b6 from "./batch-6.json";

/** Field groups for /conferences and the menu, in display order. Titles are shared with the other partner. */
const GROUPS: PartnerGroup[] = [
  { title: "Nursing", icon: "stethoscope", slugs: ["nursing-world-2026", "nursing-research-singapore-2026"] },
  { title: "Public Health & Prevention", icon: "activity", slugs: ["public-health-2026", "infectious-diseases-2026", "vaccines-2026", "nutrition-2026"] },
  { title: "Brain & Mind", icon: "brain", slugs: ["neurology-2026", "addiction-psychiatry-2026"] },
  { title: "Cancer & Oncology", icon: "ribbon", slugs: ["cancer-immuno-oncology-2026", "clinical-oncology-2026"] },
  { title: "Women & Children", icon: "baby", slugs: ["pediatrics-neonatology-2026"] },
  {
    title: "Clinical Specialties",
    icon: "heart-pulse",
    slugs: ["diabetes-endocrinology-2026", "obesity-2026", "cardiology-2026", "ophthalmology-2026", "dental-2026", "gastroenterology-2026"],
  },
];

const RAW = [...b1, ...b2, ...b3, ...b4, ...b5, ...b6] as RawPartnerConference[];

export const MAGNUS_CONFERENCES = buildPartnerConferences(RAW, GROUPS, brandColors as unknown as BrandColors);
