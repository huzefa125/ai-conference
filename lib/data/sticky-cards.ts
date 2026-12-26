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
    title: "Keynotes and scientific sessions",
    description:
      "Open with keynote presentations from clinical and research leaders, followed by scientific sessions, oral abstract presentations and panel discussions across five tracks.",
    imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000&q=80&fit=crop",
    bgColor: "bg-[#eef3ff]",
  },
  {
    eyebrow: "Day 2",
    title: "Clinical workshops and research methods",
    description:
      "Small, hands-on sessions led by clinicians and researchers. Work through clinical cases, guidelines and datasets, and leave with skills you can apply in practice or in your research.",
    imageUrl: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1000&q=80&fit=crop",
    bgColor: "bg-accent",
  },
  {
    eyebrow: "Lunchtimes and evenings",
    title: "Research presentations, exhibitors and networking",
    description:
      "Poster sessions, the exhibitor showcase and evening receptions bring physicians, nurses, physical therapists, researchers and industry partners together around shared problems.",
    imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1000&q=80&fit=crop",
    bgColor: "bg-secondary",
  },
  {
    eyebrow: "Day 3 and after",
    title: "Awards, recordings and certificates",
    description:
      "The program closes with presentation awards. Afterwards, session recordings and a certificate of attendance listing your sessions and hours are available to registered attendees.",
    imageUrl: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1000&q=80&fit=crop",
    bgColor: "bg-muted",
  },
];
