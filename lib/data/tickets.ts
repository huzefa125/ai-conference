// Registration passes. Prices are NOT confirmed: `price` stays null and `priceLabel` shows a placeholder
// until real USD pricing is set. To publish a price, set `price` (a number, in USD) and remove `priceLabel`.

export interface Ticket {
  id: string;
  name: string;
  tagline: string;
  price: number | null; // USD; null shows `priceLabel`, or "Custom" without one
  /** Shown instead of a price while pricing is not confirmed, e.g. "$[PRICE]". */
  priceLabel?: string;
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
    tagline: "Join the general sessions live from anywhere.",
    price: null,
    priceLabel: "$[PRICE]",
    priceNote: "per person · USD",
    features: [
      "Live stream of keynotes and general sessions",
      "On-demand session recordings",
      "Digital abstract book and e-posters",
      "Live Q&A with speakers",
      "Certificate of attendance",
    ],
    cta: "Register virtual",
    href: "/contact?topic=Registration",
  },
  {
    id: "full",
    name: "Full Conference",
    tagline: "All three days in [US CITY], across all five tracks.",
    price: null,
    priceLabel: "$[PRICE]",
    priceNote: "per person · USD",
    features: [
      "All keynotes, scientific sessions and panels",
      "Clinical and research-methods workshops",
      "Poster presentations and exhibitor showcase",
      "Breakfast, lunch and refreshments on all days",
      "Welcome reception and networking events",
      "Certificate of attendance listing sessions and hours",
    ],
    cta: "Register now",
    href: "/contact?topic=Registration",
    featured: true,
  },
  {
    id: "team",
    name: "Group & Institutional",
    tagline: "For hospitals, universities and departments registering five or more people.",
    price: null,
    priceNote: "group rate",
    features: [
      "Everything in Full Conference",
      "Group discount from five registrations",
      "Group check-in and reserved seating",
      "Invoice and purchase-order billing",
    ],
    cta: "Contact us",
    href: "/contact?topic=Group%20registration",
  },
];
