// Conferences shown in the navbar dropdown and on /conferences.
// The Atlas Global Healthcare Summit is the flagship event (its full details live on the home page).
// Only the first entry (the flagship) is used on the site today.
// The other entries are SAMPLE placeholders: replace names, cities, dates and images with real events.

export type Conference = {
  slug: string;
  name: string;
  city: string;
  dates: string;
  status: "Flagship" | "Upcoming" | "Coming soon";
  summary: string;
  image: string;
  href: string;
};

export const CONFERENCES: Conference[] = [
  {
    slug: "atlas-global-healthcare-summit",
    name: "Atlas Global Healthcare Summit",
    city: "[US CITY], [STATE]",
    dates: "[EVENT DATES]",
    status: "Flagship",
    summary: "Three days of keynotes, scientific sessions, clinical workshops and research presentations across five healthcare tracks, for physicians, nurses, allied health professionals, researchers and industry leaders.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80&fit=crop",
    href: "/",
  },
  {
    slug: "sample-event-one",
    name: "SAMPLE: Atlas Clinical Practice Forum",
    city: "[US CITY], [STATE]",
    dates: "[EVENT DATES]",
    status: "Upcoming",
    summary: "Placeholder event for physicians, nurses and allied health professionals. Replace with the real name, city, dates and a short description.",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80&fit=crop",
    href: "/conferences#sample-event-one",
  },
  {
    slug: "sample-event-two",
    name: "SAMPLE: Atlas Public Health Meeting",
    city: "[US CITY], [STATE]",
    dates: "[EVENT DATES]",
    status: "Coming soon",
    summary: "Placeholder event for public and population health teams. Replace with the real name, city, dates and a short description.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=80&fit=crop",
    href: "/conferences#sample-event-two",
  },
];
