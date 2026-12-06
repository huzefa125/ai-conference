// Real past conferences from our partner Precision Global Conferences (published with their permission;
// shown without a partner credit, as with Magnus). Data collected from each conference's own website.
// Images and PDFs are stored locally (scripts/download-conference-assets.mjs); colours come from each logo
// or hero photo (scripts/extract-brand-colors.mjs → brand-colors.json).
import { buildPartnerConferences, type BrandColors, type PartnerGroup, type RawPartnerConference } from "../partner-conferences";
import brandColors from "./brand-colors.json";
import b1 from "./batch-1.json";
import b2 from "./batch-2.json";
import b3 from "./batch-3.json";
import b4 from "./batch-4.json";
import b5 from "./batch-5.json";
import b6 from "./batch-6.json";

/** Same group titles as the Magnus list, so /conferences shows one combined set of fields. */
const GROUPS: PartnerGroup[] = [
  { title: "Nursing", icon: "stethoscope", slugs: ["pgc-nursing-science-2026", "pgc-nursing-research-2026", "pgc-nursing-science-2025"] },
  {
    title: "Public Health & Prevention",
    icon: "activity",
    slugs: ["pgc-public-health-2026", "pgc-public-health-midwifery-2026", "pgc-preventive-medicine-2026", "pgc-infectious-disease-2025", "pgc-public-health-midwifery-2025"],
  },
  {
    title: "Brain & Mind",
    icon: "brain",
    slugs: [
      "pgc-mental-health-2026",
      "pgc-dementia-2026",
      "pgc-psychiatry-addiction-2026",
      "pgc-international-neurology-2026",
      "pgc-neurology-world-2026",
      "pgc-addiction-2026",
      "pgc-neurology-world-2025",
      "pgc-addiction-2025",
      "pgc-dementia-2025",
      "pgc-psychiatry-addiction-2025",
      "pgc-international-neurology-2025",
    ],
  },
  { title: "Cancer & Oncology", icon: "ribbon", slugs: ["pgc-cancer-rnd-2026", "pgc-cell-gene-therapy-2026", "pgc-cancer-rnd-2025"] },
  { title: "Women & Children", icon: "baby", slugs: ["pgc-gynecology-2026"] },
  { title: "Clinical Specialties", icon: "heart-pulse", slugs: ["pgc-world-cardiology-2026", "pgc-heart-2026", "pgc-diabetes-2026", "pgc-obesity-2026"] },
  { title: "Traditional & Integrative Medicine", icon: "heart-pulse", slugs: ["pgc-traditional-medicine-2026", "pgc-naturopathy-2026"] },
  { title: "Life Sciences", icon: "activity", slugs: ["pgc-plant-science-2026"] },
];

const RAW = [...b1, ...b2, ...b3, ...b4, ...b5, ...b6] as RawPartnerConference[];

// Placed after the Magnus list; the look rotation is shifted so neighbours don't repeat a layout.
export const PRECISION_CONFERENCES = buildPartnerConferences(RAW, GROUPS, brandColors as unknown as BrandColors, 1000, 4);
