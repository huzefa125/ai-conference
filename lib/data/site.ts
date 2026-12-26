// SAMPLE DATA: venue details, FAQ answers and contact info are placeholders until confirmed.
// "1,000+" attendees is carried over from the previous site and is a target, not a confirmed figure.

// Placeholders in [SQUARE BRACKETS] mark details that are not confirmed yet. Replace every one before launch.
// Search the codebase for "[US CITY]", "[EVENT DATES]", "[VENUE NAME]" etc. to find them all.
export const EVENT_PLACEHOLDERS = {
  dates: "[EVENT DATES]",
  city: "[US CITY], [STATE]",
  venue: "[VENUE NAME]",
  timeZone: "[LOCAL TIME ZONE]",
  airport: "[NEAREST AIRPORT]",
  email: "[CONTACT EMAIL]",
  phone: "+1 (XXX) XXX-XXXX",
  address: "[US BUSINESS ADDRESS]",
};

export const VENUE = {
  eyebrow: "Atlas Global Healthcare Summit",
  title: "Three days in [US CITY]",
  intro:
    "Atlas Global brings physicians, nurses, physical therapists, allied health professionals, researchers, academics and industry leaders together for three days of keynotes, scientific sessions, clinical workshops and research presentations in the United States.",
  image:
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1400&q=80&fit=crop",
  details: [
    { label: "Dates", value: EVENT_PLACEHOLDERS.dates },
    { label: "City", value: EVENT_PLACEHOLDERS.city },
    { label: "Venue", value: EVENT_PLACEHOLDERS.venue },
    { label: "Format", value: "In person, with a live stream" },
  ],
  stats: [
    { value: "3", label: "Days" },
    { value: "5", label: "Tracks" },
    { value: "1,000+", label: "Attendees" },
  ],
};

export interface SponsorSlot {
  name: string;
  icon?: string; // placeholder mark (icon key); swap for `logo` when real
  logo?: string; // path under /public, e.g. "/sponsors/acme.svg"
  sector?: string; // one-line descriptor shown on headline cards
}

// Collaborators listed on precisionglobalconferences.com (logos copied into /public/sponsors/precision).
// Group 0 shows as the large top strip, the rest as the smaller strip underneath.
// CONFIRM before launch that each organization below is a current Atlas Global partner; remove any that are not.
export const SPONSORS: { tier: string; slots: SponsorSlot[] }[] = [
  {
    tier: "Headline partners",
    slots: [
      { name: "Capstone Vital Care", sector: "Infusion services", logo: "/sponsors/precision/collab-6.jpg" },
      { name: "Advanced Infusion Care", sector: "Infusion care", logo: "/sponsors/precision/collab-7.png" },
      { name: "Firefly Technologies", sector: "Technology", logo: "/sponsors/precision/collab-8.jpg" },
    ],
  },
  {
    tier: "Partners",
    slots: [
      { name: "10times", logo: "/sponsors/precision/collab-2.png" },
      { name: "All Conference Alert", logo: "/sponsors/precision/collab-1.png" },
      { name: "Conference Alert", logo: "/sponsors/precision/collab-9.png" },
      { name: "Conference in Europe", logo: "/sponsors/precision/collab-11.png" },
      { name: "Eventida", logo: "/sponsors/precision/collab-3.png" },
      { name: "Kind Congress", logo: "/sponsors/precision/collab-4.png" },
      { name: "Conference Locate", logo: "/sponsors/precision/collab-5.png" },
    ],
  },
];

// Sponsorship categories shown under the partner strips: the kinds of organizations we invite to sponsor
// or exhibit. These are categories, not claimed partners.
export const SPONSOR_CATEGORIES = [
  { title: "Pharmaceutical & biotechnology", text: "Companies advancing therapeutics, vaccines and biologics." },
  { title: "Medical technology & devices", text: "Diagnostics, devices, imaging and surgical technology." },
  { title: "Health systems & hospitals", text: "Hospitals, health systems and clinical service providers." },
  { title: "Universities & academic medical centers", text: "Schools of medicine, nursing, public health and allied health." },
  { title: "Research organizations & foundations", text: "Research institutes, CROs, funders and non-profit foundations." },
  { title: "Digital health & AI", text: "Health IT, data platforms, telehealth and clinical AI." },
];

export const WHY_ATTEND = [
  { icon: "ChalkboardTeacher", title: "Evidence-based clinical practice", text: "Sessions built on peer-reviewed evidence and real clinical outcomes: what the data showed, what changed practice and what did not." },
  { icon: "Notebook", title: "Scientific research presentations", text: "Original research, clinical trials, systematic reviews and case studies presented by investigators and clinicians, with time for questions." },
  { icon: "Users", title: "Interdisciplinary networking", text: "Physicians, nurses, physical therapists, researchers, educators and industry leaders in the same sessions, poster halls and receptions." },
  { icon: "Target", title: "Clinical innovations", text: "New therapies, care models, medical technologies and AI tools, evaluated with the same scrutiny as any clinical intervention." },
  { icon: "Wrench", title: "Professional development", text: "Hands-on clinical workshops, research-methods sessions and a certificate of attendance listing the sessions and hours you attended." },
  { icon: "Broadcast", title: "Academic collaboration", text: "Meet co-investigators, mentors and institutional partners from universities, academic medical centers and research organizations." },
];

// Stock photos (Unsplash) as stand-ins. They are NOT from Atlas Global; replace with photos from your own events.
export const GALLERY = [
  { src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000&q=80&fit=crop", alt: "Healthcare professionals in a conference audience", span: "col-span-2 row-span-2" },
  { src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80&fit=crop", alt: "Speaker presenting research on stage", span: "" },
  { src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80&fit=crop", alt: "Keynote session in a conference hall", span: "" },
  { src: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80&fit=crop", alt: "Attendees networking between sessions", span: "" },
  { src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80&fit=crop", alt: "Clinical workshop in a small group", span: "" },
  { src: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1000&q=80&fit=crop", alt: "Main stage of a scientific conference", span: "col-span-2" },
  { src: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?w=1000&q=80&fit=crop", alt: "Speaker addressing a healthcare audience", span: "col-span-2" },
];

export const FAQS = [
  {
    q: "When and where is the Atlas Global Healthcare Summit?",
    a: "The summit takes place [EVENT DATES] at [VENUE NAME] in [US CITY], [STATE], United States. Dates and venue will be confirmed on this page and announced to everyone on our mailing list.",
  },
  {
    q: "Who should attend?",
    a: "Physicians and medical specialists, nurses and advanced practice providers, physical therapists and allied health professionals, researchers, academics, healthcare educators, students and trainees, and industry professionals working in healthcare.",
  },
  {
    q: "How do I register, and how much are tickets?",
    a: "Register through the Tickets section on this page. All prices are in US dollars (USD). Early-bird, standard and on-site rates for each pass will be published here once confirmed: [TICKET PRICING].",
  },
  {
    q: "How do I submit an abstract?",
    a: "Submit through the abstract submission link in the Call for Abstracts section. We welcome original research, clinical case studies, systematic reviews, clinical trials and quality improvement projects in any of the five tracks. The submission deadline is [ABSTRACT DEADLINE].",
  },
  {
    q: "What presentation formats are available?",
    a: "Accepted abstracts are presented as oral presentations, poster presentations or e-posters. Keynote and plenary talks are by invitation of the scientific committee. Virtual presentation options are available for presenters who cannot travel.",
  },
  {
    q: "Will I receive a certificate? Do you offer CME or CE credits?",
    a: "Every attendee receives a certificate of attendance listing the sessions and hours attended, and presenters receive a certificate of presentation. The summit is not currently accredited for CME, CE or other continuing education credits; if accreditation is confirmed it will be announced here. Check with your licensing board or employer about what they accept.",
  },
  {
    q: "Where should I stay?",
    a: "A discounted room block at hotels near [VENUE NAME] will be listed in the Travel section once confirmed. Atlas Global does not use third-party housing agents: if anyone contacts you offering to book rooms on our behalf, do not share payment details and let us know.",
  },
  {
    q: "What is the cancellation and refund policy?",
    a: "Our full cancellation and refund policy, including deadlines and any administration fee, is published on the Refund Policy page: [REFUND POLICY TERMS]. Registrations can be transferred to a colleague with written notice before the event.",
  },
  {
    q: "I am traveling from outside the United States. Can you help?",
    a: "Yes. Registered attendees can request a letter of invitation to support a US visa application. Check visa requirements on the U.S. Department of State website (travel.state.gov) and apply early, as appointment wait times vary by country. We cannot contact embassies or consulates on your behalf.",
  },
  {
    q: "How can I contact the team?",
    a: "Email [CONTACT EMAIL] or use the form on our Contact page. The team replies within one business day.",
  },
];

export const FOOTER = {
  brand: "Atlas Global",
  blurb: "International scientific conferences connecting healthcare professionals, researchers, academics and industry leaders. Atlas Global Healthcare Summit: [EVENT DATES], [US CITY], [STATE].",
  email: "[CONTACT EMAIL]", // PLACEHOLDER: replace with the official contact email
  columns: [
    {
      title: "Event",
      links: [
        { label: "About", href: "/about" },
        { label: "Fields", href: "/#fields" },
        { label: "Agenda", href: "/#agenda" },
        { label: "Speakers", href: "/#speakers" },
      ],
    },
    {
      title: "Attend",
      links: [
        { label: "Tickets", href: "/#tickets" },
        { label: "Sponsors", href: "/#sponsors" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    // PLACEHOLDER contact details: replace with the real ones before launch.
    {
      title: "Contact",
      links: [
        { label: "[CONTACT EMAIL]", href: "/contact" },
        { label: "+1 (XXX) XXX-XXXX", href: "/contact" },
        { label: "[US BUSINESS ADDRESS]", href: "/contact" },
        { label: "Contact us", href: "/contact" },
      ],
    },
  ],
  // PLACEHOLDER social and legal links: point these at the real profiles and policy pages.
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "X", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "Instagram", href: "#" },
  ],
  legal: [
    { label: "Privacy policy", href: "#" },
    { label: "Terms & conditions", href: "#" },
    { label: "Refund policy", href: "#" },
    { label: "Code of conduct", href: "#" },
  ],
};

// Travel stops on the home page route. Venue-specific details stay as placeholders until confirmed.
export const TRAVEL = [
  {
    icon: "AirplaneLanding",
    title: "Getting there",
    text: "The nearest airport is [NEAREST AIRPORT]. Ground transportation options from the airport to [VENUE NAME] will be listed here once the venue is confirmed.",
  },
  {
    icon: "Bed",
    title: "Where to stay",
    text: "A discounted room block at hotels near [VENUE NAME] will be published here with booking instructions once confirmed.",
  },
  {
    icon: "Wheelchair",
    title: "Accessibility & visas",
    text: "Tell us about accessibility needs when you register. International attendees can request a letter of invitation to support a US visa application.",
  },
];

// Practical travel facts under the route on the home page. Venue-dependent facts stay as placeholders
// until the venue is confirmed: do not add distances, hotels or parking rates before then.
export const TRAVEL_FACTS = [
  {
    icon: "plane",
    label: "Nearest airport",
    value: "[NEAREST AIRPORT]",
    note: "Airport name, code and typical travel time to the venue will be added once the venue is confirmed.",
  },
  {
    icon: "taxi",
    label: "Ground transportation",
    value: "[GROUND TRANSPORTATION]",
    note: "Rideshare, taxi, shuttle and public transit options from the airport and hotels to the venue.",
  },
  {
    icon: "venue",
    label: "Parking",
    value: "[PARKING DETAILS]",
    note: "On-site or nearby parking, daily rates and accessible parking, once confirmed with the venue.",
  },
  {
    icon: "hotel",
    label: "Hotels nearby",
    value: "Room block coming soon",
    note: "A block of rooms at a discounted attendee rate near the venue will be published here. We never book rooms through third-party agents.",
  },
  {
    icon: "visa",
    label: "International visitors",
    value: "Visa or ESTA + invitation letter",
    note: "Check entry requirements at travel.state.gov (visas) or esta.cbp.dhs.gov (Visa Waiver Program). Registered attendees can request a letter of invitation.",
  },
  {
    icon: "clock",
    label: "Time zone",
    value: "[LOCAL TIME ZONE]",
    note: "All session times on the agenda are listed in the host city's local time.",
  },
  {
    icon: "access",
    label: "Accessibility",
    value: "ADA-accessible venue",
    note: "Tell us about mobility, hearing, vision or dietary needs when you register and we will work with the venue to accommodate them.",
  },
  {
    icon: "money",
    label: "Money and power",
    value: "US dollar (USD) · 120V",
    note: "Major credit cards are widely accepted. US outlets are types A and B (120V, 60Hz); international visitors may need an adapter.",
  },
] as const;

export const CFP = {
  title: "Call for abstracts",
  text: "We invite physicians, nurses, physical therapists, allied health professionals, researchers and academics to submit original research, clinical case studies, systematic reviews, clinical trials and quality improvement projects. Accepted abstracts are presented as oral or poster presentations to an international audience of peers and published in the conference abstract book.",
  steps: [
    { label: "Submit", text: "Send a structured abstract (background, methods, results, conclusion) of up to 300 words for one of the five tracks by [ABSTRACT DEADLINE]." },
    { label: "Peer review", text: "Each abstract is reviewed by at least two members of the scientific committee for originality, scientific quality and relevance." },
    { label: "Present", text: "Accepted authors are notified by [NOTIFICATION DATE] with their presentation format: oral, poster or e-poster." },
  ],
  cta: "Submit an abstract",
  href: "/contact?topic=Abstract%20submission",
  note: "Submission deadline: [ABSTRACT DEADLINE]",
};

// Stock photos (Unsplash) as stand-ins. They are NOT from Atlas Global; replace with photos from your own events.
export const EXPERIENCE = [
  { id: "stage", url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000&q=80&fit=crop", title: "Keynote presentations", description: "Plenary talks from clinical and research leaders" },
  { id: "talks", url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1000&q=80&fit=crop", title: "Scientific sessions", description: "Oral research presentations and panel discussions" },
  { id: "workshops", url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1000&q=80&fit=crop", title: "Clinical workshops", description: "Hands-on clinical and research-methods sessions" },
  { id: "network", url: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1000&q=80&fit=crop", title: "Networking", description: "Receptions, poster halls and exhibitor showcases" },
  { id: "hall", url: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1000&q=80&fit=crop", title: "The venue", description: "Three days in [US CITY]" },
];
