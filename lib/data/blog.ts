// NEWS & UPDATES: editorial articles and conference announcements.
// Announcement posts contain [PLACEHOLDERS] for unconfirmed details; update them as details are confirmed.
// Do not name speakers, partners or findings that have not been confirmed.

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

const EDITORIAL = { name: "Atlas Global Editorial Team", role: "Atlas Global" };

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "atlas-global-healthcare-summit-announced",
    title: "Announcing the Atlas Global Healthcare Summit in the United States",
    excerpt: "Atlas Global's flagship healthcare summit comes to [US CITY], [STATE]. Here is what the three-day program will cover and how to plan your attendance.",
    category: "Conference announcements",
    date: "2026-12-15",
    readTime: "4 min read",
    author: EDITORIAL,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&q=80&fit=crop",
    body: [
      "The Atlas Global Healthcare Summit will take place [EVENT DATES] at [VENUE NAME] in [US CITY], [STATE], with a live stream for attendees who cannot travel. The program brings together physicians, nurses, physical therapists, allied health professionals, researchers, academics and industry leaders.",
      "The scientific program is organized into five tracks: Clinical Medicine & Specialty Care; Nursing & Advanced Practice; Public Health & Population Health; Biomedical & Translational Research; and Digital Health, AI & Healthcare Technology.",
      "Each day combines keynote presentations, scientific sessions, panel discussions, oral and poster research presentations, hands-on clinical workshops and an exhibitor showcase, with networking built into lunches and evening receptions.",
      "Registration details, USD pricing and the hotel room block will be published on the website as they are confirmed. Sign up for updates through the Contact page to hear first.",
    ],
  },
  {
    slug: "call-for-abstracts-now-open",
    title: "Call for abstracts: submission guidelines and review process",
    excerpt: "We invite original research, clinical case studies, systematic reviews, clinical trials and quality improvement projects. Here is how to prepare a strong submission.",
    category: "Research submissions",
    date: "2026-12-08",
    readTime: "5 min read",
    author: EDITORIAL,
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1400&q=80&fit=crop",
    body: [
      "Abstracts are welcome in all five tracks. Eligible submission types include original research, clinical case studies, systematic reviews and meta-analyses, clinical trials, and quality improvement projects. The submission deadline is [ABSTRACT DEADLINE].",
      "Abstracts should be written in English, up to 300 words, and structured as background, methods, results and conclusion (case studies may use a free format). Include all authors and affiliations, identify the presenting author, and confirm ethics or institutional review board (IRB) approval where it applies.",
      "Each abstract is reviewed by at least two members of the scientific committee for originality, scientific quality, clarity and relevance. Authors are notified of the decision and their presentation format (oral, poster or e-poster) by [NOTIFICATION DATE].",
      "Accepted abstracts are published in the conference abstract book. Presenting authors must register by the deadline in their acceptance letter to keep their slot.",
    ],
  },
  {
    slug: "keynote-speaker-announcements",
    title: "Keynote and invited speakers: announcements coming soon",
    excerpt: "The scientific committee is finalizing the keynote and invited speaker program. Here is how speakers are selected and when to expect announcements.",
    category: "Speaker announcements",
    date: "2026-11-24",
    readTime: "3 min read",
    author: EDITORIAL,
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1400&q=80&fit=crop",
    body: [
      "Keynote and plenary speakers are invited by the scientific committee for the strength and relevance of their clinical and research work. We announce speakers only once they have confirmed, so the speaker page lists placeholders until then.",
      "We aim for a program that reflects the breadth of our audience: physicians and specialists, nurse scientists and advanced practice providers, physical therapists and rehabilitation researchers, public health leaders, translational scientists and clinical informatics experts.",
      "Confirmed speakers will be announced here and on the speakers section of the home page, with their institutions and session titles. First announcements are expected by [SPEAKER ANNOUNCEMENT DATE].",
    ],
  },
  {
    slug: "presenting-a-clinical-research-poster",
    title: "How to present a clinical research poster",
    excerpt: "A poster is a conversation, not a paper on a board. A little preparation turns a poster session into useful feedback on your study, case or quality improvement project.",
    category: "Clinical research",
    date: "2026-11-10",
    readTime: "5 min read",
    author: EDITORIAL,
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1400&q=80&fit=crop",
    body: [
      "Lead with the clinical question and the one finding that answers it. Most visitors decide in a few seconds whether to stop, so make the main result readable from six feet away.",
      "For a case study, explain early why the case matters: what was unusual, what was missed or nearly missed, and what you would want a colleague to do differently. For a quality improvement project, show the standard, the baseline, the change you made and the remeasurement.",
      "Remove anything that could identify a patient, including dates, initials and images, in line with HIPAA and your institution's policies, and obtain written consent where required.",
      "Prepare a two-minute and a ten-minute version of your story, and write down every question you are asked. They are often the best preview of what journal reviewers will ask later.",
    ],
  },
  {
    slug: "evaluating-ai-in-clinical-care",
    title: "Healthcare innovation: evaluating AI tools in clinical care",
    excerpt: "AI and digital health tools are arriving in clinics faster than the evidence behind them. The Digital Health, AI & Healthcare Technology track looks at how to evaluate them.",
    category: "Healthcare innovation",
    date: "2026-10-27",
    readTime: "5 min read",
    author: EDITORIAL,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1400&q=80&fit=crop",
    body: [
      "Clinical AI tools, from documentation assistants to risk-prediction models, are increasingly part of everyday care. For clinicians and health systems, the practical question is not whether a tool is impressive, but whether it is accurate, fair and useful for their own patients.",
      "Sessions in the Digital Health, AI & Healthcare Technology track focus on evaluation: external validation, calibration, bias across patient groups, workflow integration and monitoring after deployment.",
      "We especially welcome abstracts that report implementation experience, including tools that did not perform as expected. Honest reporting of what did not work is as valuable to the field as a positive result.",
    ],
  },
  {
    slug: "from-evidence-to-practice",
    title: "Clinical research: closing the gap between evidence and practice",
    excerpt: "A trial result or a guideline update is the start, not the end. Implementation sessions look at what it takes to change care in a real hospital or clinic.",
    category: "Clinical research",
    date: "2026-10-13",
    readTime: "5 min read",
    author: EDITORIAL,
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1400&q=80&fit=crop",
    body: [
      "Much of the gap between evidence and practice is not dramatic. It comes from a protocol nobody has time to read, an order set that does not match the new pathway, or a change that depends on one champion who then moves on.",
      "Implementation sessions bring together physicians, nurses, pharmacists, physical therapists and public health teams to discuss what they measured, who they had to bring on board, and what slipped back after six months.",
      "If your team has an implementation or quality improvement project worth sharing, even one that only partly worked, consider submitting it as an abstract for the poster sessions.",
    ],
  },
];

export const POSTS_BY_DATE = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}
