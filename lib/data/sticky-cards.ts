// Stock photos (Unsplash) as stand-ins. They are NOT from Atlas Global; replace with photos from your own events.
export interface StickyFeature {
  title: string;
  eyebrow: string;
  description: string;
  imageUrl: string;
  /** Tailwind background class from the Atlas theme. */
  bgColor: string;
}

export const STICKY_FEATURES: StickyFeature[] = [
  {
    eyebrow: "Day 1",
    title: "Plenary and grand-rounds talks",
    description:
      "Open with talks from people delivering and studying care. Hear the clinical question, what the evidence showed, what changed in practice and what did not.",
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000&q=80&fit=crop",
    bgColor: "bg-[#eef3ff]",
  },
  {
    eyebrow: "Day 2",
    title: "Case-based workshops and skills sessions",
    description:
      "Small sessions led by clinicians and researchers. Work through real cases, a guideline or a dataset and leave with something you can use on the ward, in clinic or in your study.",
    imageUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1000&q=80&fit=crop",
    bgColor: "bg-accent",
  },
  {
    eyebrow: "Lunchtimes and evenings",
    title: "Posters and people",
    description:
      "Poster and case-report sessions over lunch and open evenings put you at the same table as doctors, nurses, midwives, pharmacists and researchers working on problems close to yours.",
    imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1000&q=80&fit=crop",
    bgColor: "bg-secondary",
  },
  {
    eyebrow: "Day 3 and after",
    title: "Recordings and certificates",
    description:
      "Slides, posters and session recordings are yours after the event, and your certificate of attendance lists contact hours you can submit to your licensing body.",
    imageUrl: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1000&q=80&fit=crop",
    bgColor: "bg-muted",
  },
];
