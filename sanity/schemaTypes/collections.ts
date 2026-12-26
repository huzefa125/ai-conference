import { defineArrayMember, defineField, defineType } from "sanity";
import { TRACK_OPTIONS, iconField, imageFields, orderField } from "./helpers";
import { CONFERENCE_SITE_GROUPS, conferenceIdentityFields, conferenceSiteFields } from "./conference-site-fields";

const ordered = [{ title: "Sort order", name: "order", by: [{ field: "order", direction: "asc" as const }] }];

export const speaker = defineType({
  name: "speaker",
  title: "Speaker",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string", validation: (r) => r.required() }),
    defineField({ name: "company", type: "string" }),
    defineField({ name: "track", type: "string", options: { list: TRACK_OPTIONS } }),
    defineField({ name: "keynote", title: "Keynote speaker", type: "boolean", initialValue: false }),
    ...imageFields("photo", "Photo"),
    defineField({ name: "linkedin", title: "LinkedIn URL", type: "string" }),
    defineField({ name: "x", title: "X / Twitter URL", type: "string" }),
    orderField,
  ],
  orderings: ordered,
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});

export const track = defineType({
  name: "track",
  title: "Track",
  type: "document",
  fields: [
    defineField({ name: "trackId", title: "Track", type: "string", options: { list: TRACK_OPTIONS }, validation: (r) => r.required() }),
    defineField({ name: "label", title: "Display name", type: "string", validation: (r) => r.required() }),
  ],
  preview: { select: { title: "label", subtitle: "trackId" } },
});

export const agendaDay = defineType({
  name: "agendaDay",
  title: "Agenda day",
  type: "document",
  fields: [
    defineField({ name: "dayId", title: "Day ID", type: "string", description: 'e.g. "day-1"', validation: (r) => r.required() }),
    defineField({ name: "label", type: "string", description: 'e.g. "Day 1"', validation: (r) => r.required() }),
    defineField({ name: "date", type: "string", description: 'e.g. "Wed, May 12"', validation: (r) => r.required() }),
    defineField({
      name: "sessions",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "session",
          fields: [
            defineField({ name: "time", type: "string", description: '24h start time, e.g. "09:30"', validation: (r) => r.required().regex(/^\d{2}:\d{2}$/) }),
            defineField({ name: "duration", title: "Duration (minutes)", type: "number", validation: (r) => r.required().min(5) }),
            defineField({ name: "title", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "kind",
              type: "string",
              options: { list: ["keynote", "talk", "workshop", "panel", "break"] },
              validation: (r) => r.required(),
            }),
            defineField({ name: "track", type: "string", options: { list: TRACK_OPTIONS }, description: "Leave empty for keynotes and breaks." }),
            defineField({ name: "speaker", type: "string" }),
            defineField({ name: "role", type: "string" }),
            defineField({ name: "room", type: "string" }),
          ],
          preview: { select: { title: "title", time: "time", kind: "kind" }, prepare: (s) => ({ title: `${s.time} · ${s.title}`, subtitle: s.kind }) },
        }),
      ],
    }),
    orderField,
  ],
  orderings: ordered,
  preview: { select: { title: "label", subtitle: "date" } },
});

export const ticket = defineType({
  name: "ticket",
  title: "Ticket",
  type: "document",
  fields: [
    defineField({ name: "ticketId", title: "Ticket ID", type: "string", validation: (r) => r.required() }),
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "tagline", type: "string" }),
    defineField({ name: "price", title: "Price (USD)", type: "number", description: 'Leave empty to show "Custom".' }),
    defineField({ name: "priceLabel", title: "Price placeholder", type: "string", description: 'Shown while the price is empty, e.g. "$[PRICE]". Leave both empty to show "Custom".' }),
    defineField({ name: "priceNote", type: "string", description: 'e.g. "per person"' }),
    defineField({ name: "features", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "cta", title: "Button text", type: "string" }),
    defineField({ name: "href", title: "Button link", type: "string" }),
    defineField({ name: "featured", title: "Highlight as most popular", type: "boolean", initialValue: false }),
    orderField,
  ],
  orderings: ordered,
  preview: { select: { title: "name", subtitle: "tagline" } },
});

export const sponsor = defineType({
  name: "sponsor",
  title: "Sponsor",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "tier",
      type: "string",
      options: { list: [{ title: "Headline partner", value: "headline" }, { title: "Partner", value: "partner" }], layout: "radio" },
      initialValue: "partner",
      validation: (r) => r.required(),
    }),
    ...imageFields("logo", "Logo"),
    { ...iconField("Shown when there is no logo."), title: "Placeholder icon" },
    orderField,
  ],
  orderings: ordered,
  preview: { select: { title: "name", subtitle: "tier", media: "logo" } },
});

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [
    defineField({ name: "question", type: "string", validation: (r) => r.required() }),
    defineField({ name: "answer", type: "text", rows: 4, validation: (r) => r.required() }),
    orderField,
  ],
  orderings: ordered,
  preview: { select: { title: "question" } },
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Role and company", type: "string" }),
    defineField({ name: "quote", type: "text", rows: 3, validation: (r) => r.required() }),
    ...imageFields("photo", "Photo"),
    orderField,
  ],
  orderings: ordered,
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "excerpt", type: "text", rows: 3 }),
    defineField({ name: "category", type: "string" }),
    defineField({ name: "date", title: "Publish date", type: "date", validation: (r) => r.required() }),
    defineField({ name: "readTime", title: "Read time", type: "string", description: 'e.g. "5 min read"' }),
    defineField({
      name: "author",
      type: "object",
      fields: [defineField({ name: "name", type: "string" }), defineField({ name: "role", type: "string" })],
    }),
    ...imageFields("image", "Cover image"),
    defineField({ name: "body", type: "array", of: [defineArrayMember({ type: "block" })] }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", media: "image" } },
});

const GROUP_ICONS = [
  { title: "Stethoscope (nursing, clinical)", value: "stethoscope" },
  { title: "Activity (public health)", value: "activity" },
  { title: "Brain (neurology, mental health)", value: "brain" },
  { title: "Ribbon (cancer, immunology)", value: "ribbon" },
  { title: "Baby (women, children)", value: "baby" },
  { title: "Heart pulse (cardiometabolic)", value: "heart-pulse" },
];

/**
 * One conference at /conferences/<slug>, opened in a new tab as its own website: its theme, layout, header,
 * hero and footer are set in the "Theme & layout" and "Footer" tabs.
 */
export const conference = defineType({
  name: "conference",
  title: "Conference",
  type: "document",
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "content", title: "Page content" },
    ...CONFERENCE_SITE_GROUPS,
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "published",
      title: "Published",
      type: "boolean",
      description: "Only published conferences get a page, a card on /conferences and a link in the menu.",
      initialValue: false,
      group: "main",
    }),
    defineField({ name: "name", type: "string", validation: (r) => r.required(), group: "main" }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (r) => r.required(), group: "main" }),
    defineField({ name: "shortName", title: "Short name", type: "string", description: "Shown on the hero photo, e.g. \"Nursing Science\".", group: "main" }),
    defineField({ name: "field", type: "string", description: "Discipline label, e.g. \"Neurology\".", group: "main" }),
    defineField({ name: "group", title: "Field group", type: "string", description: "Breadcrumb and grouping, e.g. \"Brain & Mind\".", group: "main" }),
    defineField({ name: "groupIcon", title: "Group icon", type: "string", options: { list: GROUP_ICONS }, group: "main" }),
    defineField({ name: "tagline", type: "string", group: "main" }),
    defineField({ name: "dates", type: "string", description: "Leave empty until confirmed: the page shows \"To be announced\".", group: "main" }),
    defineField({ name: "city", type: "string", description: "Leave empty until confirmed.", group: "main" }),
    defineField({ name: "format", type: "string", initialValue: "Hybrid: in person and online", group: "main" }),
    defineField({
      name: "status",
      type: "string",
      options: { list: [{ title: "Upcoming", value: "upcoming" }, { title: "Concluded", value: "concluded" }] },
      initialValue: "upcoming",
      group: "main",
    }),
    ...imageFields("image", "Hero image").map((f) => ({ ...f, group: "main" })),
    ...conferenceIdentityFields,
    defineField({ name: "about", type: "text", rows: 6, group: "content" }),
    defineField({ name: "whyAttend", title: "Why attend", type: "array", of: [{ type: "string" }], group: "content" }),
    defineField({ name: "whoShouldAttend", title: "Who should attend", type: "array", of: [{ type: "string" }], group: "content" }),
    defineField({
      name: "sessions",
      title: "Scientific sessions",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "object",
          name: "session",
          fields: [defineField({ name: "title", type: "string" }), defineField({ name: "text", type: "text", rows: 2 })],
          preview: { select: { title: "title", subtitle: "text" } },
        }),
      ],
    }),
    ...conferenceSiteFields,
    defineField({
      name: "seo",
      title: "SEO",
      type: "object",
      group: "seo",
      fields: [
        defineField({ name: "title", type: "string" }),
        defineField({ name: "description", type: "text", rows: 3 }),
        defineField({ name: "keywords", type: "array", of: [{ type: "string" }] }),
      ],
    }),
    { ...orderField, group: "main" },
  ],
  orderings: ordered,
  preview: {
    select: { title: "name", field: "field", published: "published", media: "image" },
    prepare: ({ title, field, published, media }) => ({ title, subtitle: `${field ?? ""}${published ? " · Published" : " · Draft"}`, media }),
  },
});

export const highlight = defineType({
  name: "highlight",
  title: "Highlight card",
  description: 'The stacked cards in "Your three days".',
  type: "document",
  fields: [
    defineField({ name: "eyebrow", type: "string" }),
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 3 }),
    ...imageFields("image", "Image"),
    defineField({
      name: "bgColor",
      title: "Background",
      type: "string",
      options: {
        list: [
          { title: "Light blue", value: "bg-[#e8effd]" },
          { title: "Sage", value: "bg-accent" },
          { title: "Sand", value: "bg-secondary" },
          { title: "Muted", value: "bg-muted" },
        ],
      },
      initialValue: "bg-secondary",
    }),
    orderField,
  ],
  orderings: ordered,
  preview: { select: { title: "title", subtitle: "eyebrow", media: "image" } },
});

export const galleryItem = defineType({
  name: "galleryItem",
  title: "Experience photo",
  description: 'Photos in "The experience" gallery.',
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", type: "string" }),
    ...imageFields("image", "Photo"),
    orderField,
  ],
  orderings: ordered,
  preview: { select: { title: "title", subtitle: "description", media: "image" } },
});
