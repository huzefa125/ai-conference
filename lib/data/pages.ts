// About and Contact page copy. Values in [SQUARE BRACKETS] are placeholders: replace them with confirmed
// information before launch.

export const ABOUT = {
  hero: {
    eyebrow: "About Atlas Global",
    title: "Connecting research, practice and people.",
    // Big uppercase headline, one entry per line; the last line is set in brand blue.
    lines: ["Where research", "meets", "practice."],
    // Accent line (display font) under the headline.
    note: "...international healthcare conferences.",
    caption: "Scientific session",
    link: { label: "Read our story", href: "#story" },
    text: "Atlas Global brings healthcare professionals, researchers and industry leaders together at international healthcare conferences for scientific exchange and clinical education.",
  },
  story: {
    title: "Why we run Atlas Global",
    paragraphs: [
      "Healthcare advances when research reaches practice. We build scientific meetings where new evidence, clinical experience and industry innovation meet in the same room.",
      "Every Atlas Global program is built around peer-reviewed abstracts, invited keynotes and hands-on clinical workshops. Sessions cover the evidence, how it was generated, what changed practice and what did not, with time for questions and discussion.",
      "Our conferences are organized by Atlas Global with a scientific committee of practicing clinicians, researchers and academics who review every abstract and shape each program.",
    ],
    // Same word-by-word reveal as the home page statement; pills mark the key phrases.
    leadSegments: [
      { text: "Healthcare advances when" },
      { text: "research", pill: "accent-solid" as const },
      { text: "reaches" },
      { text: "clinical practice", pill: "maroon-solid" as const },
      { text: ". Our healthcare conferences bring people together to share evidence and ideas." },
    ],
    // Three short pillars under the statement (code-only, like leadSegments).
    pillars: [
      { title: "Peer-reviewed science", text: "Scientific conferences featuring peer-reviewed abstracts, invited keynotes and hands-on clinical workshops." },
      { title: "Clinician-led programs", text: "Practicing clinicians, researchers and academics review abstracts and help shape the scientific program." },
      { title: "Evidence to practice", text: "Healthcare professionals share research, discuss clinical practice and connect across disciplines." },
    ],
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80&fit=crop",
    image2: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=900&q=80&fit=crop",
    banner: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1800&q=80&fit=crop",
    ctaImage: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1800&q=80&fit=crop",
  },
  // Core values: header copy, an accent line, then a 3x2 grid on the About page.
  valuesIntro: {
    eyebrow: "What we stand for",
    text: "The principles we use to select speakers, review abstracts and run every conference. If a decision breaks one of these, we change the decision.",
    note: "six commitments, no hype.",
  },
  values: [
    { title: "Scientific rigor", text: "Every abstract is peer reviewed by the scientific committee, and every session shows its methods: the study design, the data and the limitations." },
    { title: "Evidence, not hype", text: "Industry and innovation are welcome on the program, but claims are held to the same standard as any clinical evidence. No sales pitches dressed up as keynotes." },
    { title: "Built for collaboration", text: "Workshops, poster sessions, receptions and exhibitor showcases are designed so you leave with collaborators and contacts, not just notes." },
    { title: "Open across disciplines", text: "Physicians, nurses, physical therapists, researchers, educators and students share the same sessions. A good question matters more than seniority." },
    { title: "Respect for your time", text: "Sessions start on time, talks stay focused and every track is planned to avoid filler. We know clinicians take time away from patients to attend." },
    { title: "Transparency", text: "We do not claim accreditation, partnerships or speakers we have not confirmed. What you read on this site is what you get at the conference." },
  ],
  // PLACEHOLDER TEAM: names are placeholders and the portraits are stock photos (Unsplash). Replace both with the real team.
  team: [
    { name: "[TEAM MEMBER NAME]", role: "Conference Director", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&fit=crop&crop=faces", linkedin: "#" },
    { name: "[TEAM MEMBER NAME]", role: "Scientific Program Lead", photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80&fit=crop&crop=faces", linkedin: "#" },
    { name: "[TEAM MEMBER NAME]", role: "Partnerships Lead", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80&fit=crop&crop=faces", linkedin: "#" },
    { name: "[TEAM MEMBER NAME]", role: "Attendee Experience", photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80&fit=crop&crop=faces", linkedin: "#" },
    { name: "[TEAM MEMBER NAME]", role: "Production Lead", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80&fit=crop&crop=faces", linkedin: "#" },
    { name: "[TEAM MEMBER NAME]", role: "Speaker Relations", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80&fit=crop&crop=faces", linkedin: "#" },
  ],
  // PLACEHOLDER QUOTE: replace with a real, attributed quote from the team.
  teamQuote: {
    text: "[TEAM QUOTE: a short statement from the conference director about why Atlas Global exists.]",
    name: "[TEAM MEMBER NAME]",
    role: "Conference Director",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&fit=crop&crop=faces",
  },
  // Host-country section. City-specific facts are added once the host city is confirmed.
  city: {
    title: "Why the United States",
    text: "The United States brings together academic medicine, biomedical research and healthcare innovation. It offers a setting for clinicians, researchers and industry professionals from around the world to share ideas and build connections.",
    coords: "[US CITY], [STATE]",
    image: "/images/stage.jpg",
    facts: [
      { icon: "Buildings", title: "Academic medicine", text: "A dense network of teaching hospitals, academic medical centers and schools of medicine, nursing and public health." },
      { icon: "Dna", title: "Research and innovation", text: "A large biomedical, pharmaceutical, medical-technology and digital-health sector working from lab to clinic." },
      { icon: "AirplaneTilt", title: "A global meeting place", text: "An opportunity for healthcare professionals from the United States and abroad to connect across disciplines." },
      { icon: "ForkKnife", title: "[HOST CITY HIGHLIGHT]", text: "[Add a confirmed reason to visit the host city, such as its medical district, universities or attractions.]" },
    ],
  },
  process: {
    title: "How the program is built",
    steps: [
      { label: "Call for abstracts", text: "Physicians, nurses, physical therapists, researchers and academics submit original research, case studies, reviews, trials and quality improvement projects for one of the five tracks." },
      { label: "Peer review", text: "At least two members of the scientific committee review each abstract against the same criteria: originality, scientific quality, clarity and relevance." },
      { label: "Curated tracks", text: "Accepted abstracts are scheduled as oral, poster or e-poster presentations alongside invited keynotes, panels and workshops across three days." },
    ],
  },
  // Closing "passes" section: headline on the left, two ticket-shaped cards on the right.
  passes: {
    eyebrow: "Next summit",
    titleLead: "Share your work",
    titleMid: "at",
    titleBrand: "Atlas",
    titleTail: "Global",
    text: "Three days of keynotes, scientific sessions, workshops and research presentations.",
    cards: [
      {
        variant: "perforated" as const,
        tag: "Teams of 5+",
        title: "Bring your whole team",
        text: "Group registration for departments, hospitals, universities and research groups, with one invoice and seats together. Tell us how many are coming and we'll put an offer together.",
        cta: { label: "Plan a group registration", href: "/contact?topic=Group%20registration" },
      },
      {
        variant: "notched" as const,
        tag: "Admit one",
        title: "Register now",
        text: "Keynotes, scientific sessions, hands-on workshops, poster sessions and networking, plus recordings and a certificate of attendance after the event.",
        cta: { label: "Choose your pass", href: "/#tickets" },
      },
    ],
  },
  cta: {
    title: "Join us in [US CITY]",
    text: "Three days of research, clinical education and collaboration. Choose your pass and reserve your seat.",
    primary: { label: "Register now", href: "/#tickets" },
    secondary: { label: "Contact the team", href: "/contact" },
  },
};

export const CONTACT = {
  hero: {
    eyebrow: "Contact",
    title: "Get in touch",
    text: "Questions about registration, abstract submission, speaking, certificates of attendance, sponsorship, exhibiting or group registration? Send us a note and the team will reply within one business day.",
  },
  // PLACEHOLDER contact details: replace with the official email, US phone number and business address.
  email: "[CONTACT EMAIL]",
  phone: "+1 (XXX) XXX-XXXX",
  address: ["[US BUSINESS ADDRESS]", "[CITY], [STATE] [ZIP CODE]", "United States"],
  hours: "Monday to Friday, 9:00 AM to 5:00 PM [LOCAL TIME ZONE]",
  topics: ["Registration", "Group registration", "Abstract submission", "Speaking", "Sponsorship and exhibiting", "Press and media", "Something else"],
  // Topic cards: "topic" must match one of `topics` so the form can preselect it.
  help: [
    { icon: "Ticket", title: "Registration and groups", text: "Passes, invoices, purchase orders and group registration for departments and institutions.", topic: "Group registration" },
    { icon: "MicrophoneStage", title: "Abstracts and speaking", text: "Questions about the call for abstracts, presentation formats or your submission.", topic: "Abstract submission" },
    { icon: "Handshake", title: "Sponsorship and exhibiting", text: "Sponsorship and exhibitor packages for healthcare, pharmaceutical, medical-technology and research organizations.", topic: "Sponsorship and exhibiting" },
    { icon: "Newspaper", title: "Press and media", text: "Press passes, interviews with speakers and media inquiries.", topic: "Press and media" },
  ],
  quick: [
    { label: "Become a sponsor", href: "/#sponsors" },
    { label: "Submit an abstract", href: "/#cfp" },
    { label: "Read the FAQ", href: "#contact-faq" },
  ],
};
