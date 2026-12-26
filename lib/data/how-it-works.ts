export type StepTheme = "primary" | "navy" | "cream";

export const HOW_IT_WORKS = {
  title: "Three simple steps to your seat.",
  intro:
    "Pick your pass, confirm your details, and arrive ready. We handle everything in between.",
  steps: [
    {
      number: "01",
      title: "Choose your pass",
      body: "Choose in-person, virtual or group registration for the Atlas Global Healthcare Summit.",
      theme: "primary" as StepTheme,
    },
    {
      number: "02",
      title: "Confirm your details",
      body: "Share your name, profession, organization and email. We send your confirmation and schedule right away.",
      theme: "navy" as StepTheme,
    },
    {
      number: "03",
      title: "Arrive and connect",
      body: "Show your QR code at check-in, collect your badge and meet the clinicians, researchers and partners you came to see.",
      theme: "cream" as StepTheme,
    },
  ],
  cta: {
    title: "Walk in ready.",
    body: "When your plan is set before the doors open, you spend the days learning and meeting people instead of queueing.",
    label: "Register now",
    href: "#tickets",
  },
};
