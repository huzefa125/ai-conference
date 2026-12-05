import { defineCliConfig } from "sanity/cli";

// Used by `npm run studio`, `npm run studio:deploy` and the seed scripts.
export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  },
  // The hosted Studio: https://atlas-conferences.sanity.studio
  studioHost: "atlas-conferences",
  deployment: {
    appId: "h679tb94sssq904falgcu8oe",
  },
});
