// SAMPLE DATA: prices, tiers and inclusions are placeholders. Replace with the real offer before launch.

export interface Ticket {
  id: string;
  name: string;
  tagline: string;
  price: number | null; // USD; null shows "Contact us"
  priceNote: string;
  features: string[];
  cta: string;
  href: string;
  featured?: boolean;
}

export const TICKETS: Ticket[] = [
  {
    id: "virtual",
    name: "Virtual",
    tagline: "Follow the main stage from anywhere.",
    price: 149,
    priceNote: "per person",
    features: [
      "Live stream of the plenary and grand-rounds talks",
      "Session recordings for 90 days",
      "Slides and e-posters",
      "Attendee Q&A chat",
      "Certificate of attendance for sessions watched live",
    ],
    cta: "Get virtual pass",
    href: "#register",
  },
  {
    id: "full",
    name: "Full Access",
    tagline: "Three days in Hyderabad, all five tracks.",
    price: 699,
    priceNote: "per person",
    features: [
      "All sessions across five tracks",
      "Case-based workshops and skills sessions",
      "Lunch and refreshments, all days",
      "Poster sessions and networking evenings",
      "Session recordings for one year",
      "Certificate of attendance listing contact hours",
    ],
    cta: "Get full access",
    href: "#register",
    featured: true,
  },
  {
    id: "team",
    name: "Team & Department",
    tagline: "For wards, departments and hospitals sending five or more people.",
    price: null,
    priceNote: "volume pricing",
    features: [
      "Everything in Full Access",
      "Group discount from five seats",
      "Group check-in and reserved seating",
      "Invoice and purchase-order billing",
    ],
    cta: "Talk to us",
    href: "#contact",
  },
];
