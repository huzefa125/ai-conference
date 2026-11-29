// SAMPLE BLOG POSTS: placeholder articles so the blog layout can be reviewed.
// Replace titles, authors, dates and body text with real posts before launch.

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO date, used for sorting
  readTime: string;
  author: { name: string; role: string };
  image: string;
  body: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "what-to-expect-at-atlas-global-2026",
    title: "What to expect at Atlas Global 2026",
    excerpt: "Three days, five tracks and a lot of corridor conversations between people who deliver and study care. Here is how the programme fits together and how to plan your days.",
    category: "Event news",
    date: "2026-10-28",
    readTime: "5 min read",
    author: { name: "Arjun Varma", role: "Summit Director" },
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&q=80&fit=crop",
    body: [
      "Atlas Global 2026 runs from 18 to 20 November in Hyderabad, with a live stream for delegates who cannot travel. The programme is split into five tracks: Clinical Medicine, Nursing & Midwifery, Public Health & Epidemiology, Biomedical Research, and Digital Health & Data.",
      "Mornings open with plenary talks in a grand-rounds format: a clinician, nurse or researcher walks through a real question from their service or study, what the evidence showed, what changed in practice and what did not. Afternoons split into track sessions, case-based workshops and small skills sessions.",
      "Poster and case-report sessions run over lunch on all three days. They are where many early-career clinicians and researchers present, and where some of the most useful questions get asked.",
      "Before you arrive, look through the agenda, mark two or three sessions you do not want to miss and leave the rest of the day flexible. Evenings are kept open on purpose. Your certificate of attendance lists contact hours, which you can submit to your licensing body under its own rules.",
    ],
  },
  {
    slug: "how-we-pick-talks-for-the-programme",
    title: "How the scientific committee picks talks",
    excerpt: "We look for people delivering and studying care, not just summarising it. Here is what the scientific committee looks for in an abstract.",
    category: "Programme",
    date: "2026-10-14",
    readTime: "4 min read",
    author: { name: "Sana Kapoor", role: "Chair, Scientific Committee" },
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1400&q=80&fit=crop",
    body: [
      "Every abstract is read blind by at least two reviewers from the relevant track, usually one practising clinician and one researcher. We look first at what the authors actually did: the question, the design, the population, the outcomes measured and how they were analysed.",
      "The strongest submissions are clear about limitations, report ethics approval or audit registration where it applies, and are honest about what did not work. Negative and null results, and quality-improvement projects that stalled, are welcome.",
      "We also aim for a mix of professions, career stages, settings and regions, so the room hears from resident doctors, nurses, midwives, pharmacists, public-health teams and laboratory scientists alike, from district hospitals as well as large teaching centres.",
      "If your abstract is not accepted for an oral presentation, we may offer a poster slot instead, and we send short written feedback either way.",
    ],
  },
  {
    slug: "planning-your-trip-to-hyderabad",
    title: "Planning your trip to Hyderabad",
    excerpt: "Where to stay, how to get around and what to eat while you are in town for the summit.",
    category: "Travel",
    date: "2026-09-30",
    readTime: "6 min read",
    author: { name: "Leela Menon", role: "Delegate Experience" },
    image: "https://images.unsplash.com/photo-1657981630164-769503f3a9a8?w=1400&q=80&fit=crop",
    body: [
      "Rajiv Gandhi International Airport (HYD) has direct flights from most Indian cities and many international hubs. If you need a visa invitation letter or a letter to support study leave, request it from the registration page at least six weeks ahead.",
      "HITEC City and the Financial District are close to the venue and have hotels at different price points. We hold a block of discounted rooms for students, trainees and early-career nurses and midwives.",
      "App-based cabs are the easiest way to get around. Allow extra time during the morning and evening rush, and if you are bringing a printed poster, keep the tube as cabin luggage.",
      "Many delegates are coming straight off night shifts or busy rotas, so build in a rest day if you can. And keep one evening free for the old city: the Charminar, the markets around it and, of course, Hyderabadi biryani.",
    ],
  },
  {
    slug: "what-makes-a-good-poster-session",
    title: "Presenting a clinical poster or case report",
    excerpt: "A poster is a conversation, not a paper on a board. A little preparation turns a quiet hour into useful feedback on your audit, study or case.",
    category: "Tips",
    date: "2026-09-16",
    readTime: "5 min read",
    author: { name: "Kabir Sethi", role: "Posters & Abstracts Lead" },
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1400&q=80&fit=crop",
    body: [
      "Lead with the clinical question and the one finding that answers it. Most visitors decide in a few seconds whether to stop, so the main result should be readable from two metres away.",
      "For a case report, say early why the case matters: what was unusual, what was missed or nearly missed, and what you would want a colleague to do differently. For an audit or quality-improvement project, show the standard, the baseline, the change you made and the re-audit.",
      "Remove anything that could identify a patient, including dates, initials and images, and have written consent where your institution requires it. Reviewers check this, and so do the people who stop at your board.",
      "Prepare a two-minute and a ten-minute version of your story, and write down every question you are asked. They are often the best preview of what journal reviewers will ask later.",
    ],
  },
  {
    slug: "from-evidence-to-practice",
    title: "From evidence to practice",
    excerpt: "A trial result or a guideline update is the start, not the end. This year's implementation sessions look at what it takes to change care on a real ward or in a real clinic.",
    category: "Programme",
    date: "2026-09-02",
    readTime: "5 min read",
    author: { name: "Dev Malhotra", role: "Track Chair, Public Health & Epidemiology" },
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1400&q=80&fit=crop",
    body: [
      "Most of the gap between evidence and practice is not dramatic. It comes from a protocol nobody has time to read, a form that does not match the new pathway, or a change that depends on one enthusiastic person who then moves on.",
      "The implementation sessions this year are led by clinicians, nurses, pharmacists and public-health teams who have tried to close that gap in their own services: what they measured, who they had to bring on board, and what slipped back after six months.",
      "One workshop takes a recent guideline change and asks small groups to plan its roll-out in a mid-sized district hospital, from staff training to the audit that will show whether it worked. It is a useful, slightly humbling exercise.",
      "If your team has an implementation project worth sharing, even a small one that only partly worked, the poster sessions are a good place to bring it.",
    ],
  },
  {
    slug: "a-look-back-at-last-year",
    title: "A look back at last year",
    excerpt: "What we learned from our last event, and the changes we made for 2026 because of your feedback.",
    category: "Event news",
    date: "2026-08-19",
    readTime: "5 min read",
    author: { name: "Tara Bose", role: "Speaker Relations" },
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1400&q=80&fit=crop",
    body: [
      "After every event we send a short survey and read every answer. The most common request was more time between sessions and longer slots for questions after each talk.",
      "This year breaks are longer, every talk has at least ten minutes of discussion, and the poster hall is open all day rather than for a single hour.",
      "You also asked for more practical content, so we added more case-based workshops and skills sessions, timed the programme around shift patterns where we could, and increased travel grants for nurses, midwives, trainees and early-career researchers.",
      "Thank you to everyone who shared feedback. Keep it coming.",
    ],
  },
];

export const POSTS_BY_DATE = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
