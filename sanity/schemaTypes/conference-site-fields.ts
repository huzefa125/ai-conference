import { defineArrayMember, defineField } from "sanity";
import { imageFields } from "./helpers";
import { SITE_SECTION_IDS, SITE_SECTION_LABELS } from "../../lib/data/conference-site";

/*
 * The fields that turn a conference page into its own website: colours, fonts, header/hero/footer
 * layout, section order and names, plus optional extra sections (numbers, speakers, gallery, testimonials,
 * sponsors, venue, downloads) and its own footer. Empty fields use the built-in design of the field group.
 */

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
const color = (name: string, title: string, description: string) =>
  defineField({
    name,
    title,
    type: "string",
    description: `${description} Hex colour, e.g. #7c3aed.`,
    validation: (r) => r.regex(HEX, { name: "hex colour" }),
  });

const SECTION_OPTIONS = SITE_SECTION_IDS.map((id) => ({ title: SITE_SECTION_LABELS[id], value: id }));

/** Studio tabs these fields use. */
export const CONFERENCE_SITE_GROUPS = [
  { name: "design", title: "Theme & layout" },
  { name: "extras", title: "Extra sections" },
  { name: "footer", title: "Footer" },
];

/** Fields for the "Main" tab. */
export const conferenceIdentityFields = [
  defineField({
    name: "partner",
    title: "Organised by (partner)",
    type: "object",
    group: "main",
    description: "Credit shown on the page, e.g. Magnus Group, with a link to the event's original website.",
    fields: [defineField({ name: "name", type: "string" }), defineField({ name: "url", title: "Original website", type: "url" })],
  }),
  defineField({ name: "edition", type: "string", description: "e.g. \"6th Edition\". Shown in the hero and header.", group: "main" }),
  defineField({ name: "year", type: "number", validation: (r) => r.integer(), group: "main" }),
  ...imageFields("logo", "Logo (header)", "main"),
  defineField({
    name: "cta",
    title: "Header button",
    type: "object",
    group: "main",
    description: "Empty uses \"Register\" for upcoming and \"Get notified\" for concluded conferences.",
    fields: [defineField({ name: "label", type: "string" }), defineField({ name: "href", title: "Link", type: "string" })],
  }),
];

export const conferenceSiteFields = [
    /* Theme & layout */
    defineField({
      name: "theme",
      type: "object",
      group: "design",
      title: "Theme (overrides)",
      description: "Leave empty: every conference uses the shared design in Conference settings → Design. Fill a field only if this conference must differ.",
      options: { collapsible: true, collapsed: false },
      fields: [
        color("primary", "Primary", "Buttons, links and highlights."),
        color("onPrimary", "Text on primary", "Text on primary buttons."),
        color("accent", "Accent", "Small labels, dots and accent bars."),
        color("background", "Background", "Page background."),
        color("surface", "Surface", "Alternate section bands and cards."),
        color("text", "Text", "Main text."),
        color("mutedText", "Muted text", "Secondary text."),
        color("dark", "Dark", "Dark header, footer and hero overlay."),
        color("onDark", "Text on dark", "Text on dark blocks."),
        defineField({
          name: "headingFont",
          title: "Heading font",
          type: "string",
          options: {
            list: [
              { title: "Modern sans (Plus Jakarta)", value: "jakarta" },
              { title: "Serif (Source Serif)", value: "serif" },
              { title: "Plain sans (IBM Plex)", value: "plex" },
              { title: "Monospace (IBM Plex Mono)", value: "mono" },
              { title: "Display (Franie)", value: "display" },
            ],
            layout: "radio",
          },
        }),
        defineField({
          name: "bodyFont",
          title: "Body font",
          type: "string",
          options: { list: [{ title: "IBM Plex Sans", value: "plex" }, { title: "Plus Jakarta Sans", value: "jakarta" }], layout: "radio" },
        }),
        defineField({
          name: "corners",
          type: "string",
          options: { list: [{ title: "Sharp", value: "sharp" }, { title: "Soft", value: "soft" }, { title: "Round", value: "round" }], layout: "radio" },
        }),
      ],
    }),
    defineField({
      name: "layout",
      title: "Layout (overrides)",
      type: "object",
      group: "design",
      description: "Leave empty to use the shared layout in Conference settings → Design.",
      fields: [
        defineField({
          name: "header",
          type: "string",
          options: {
            list: [
              { title: "Classic: logo left, links right", value: "classic" },
              { title: "Centered: info strip, logo centred, links below", value: "centered" },
              { title: "Dark: dark bar", value: "dark" },
            ],
          },
        }),
        defineField({
          name: "hero",
          type: "string",
          options: {
            list: [
              { title: "Split: text and photo side by side", value: "split" },
              { title: "Centered: big title, photo band below", value: "centered" },
              { title: "Full bleed: photo behind the title", value: "fullbleed" },
            ],
          },
        }),
        defineField({
          name: "footer",
          type: "string",
          options: {
            list: [
              { title: "Columns: dark, four columns", value: "columns" },
              { title: "Band: big call to action, then a slim row", value: "band" },
              { title: "Minimal: one row", value: "minimal" },
            ],
          },
        }),
        defineField({
          name: "sections",
          title: "Sections and order",
          type: "array",
          description: "Drag to reorder; remove a section to hide it. Sections with no content are hidden automatically.",
          of: [{ type: "string", options: { list: SECTION_OPTIONS } }],
        }),
      ],
    }),
    defineField({
      name: "labels",
      title: "Section names",
      type: "object",
      group: "design",
      description: "Rename sections in the menu and headings. Empty uses the default name.",
      options: { collapsible: true, collapsed: true },
      fields: SITE_SECTION_IDS.map((id) => defineField({ name: id, title: SITE_SECTION_LABELS[id], type: "string" })),
    }),
    /* Extra sections (each is hidden while empty) */
    defineField({
      name: "announcement",
      title: "Announcement bar",
      type: "string",
      group: "extras",
      description: "Thin bar above the header. Empty shows \"Hybrid event: attend in person or online\" for hybrid conferences.",
    }),
    defineField({
      name: "welcome",
      title: "Welcome message",
      type: "object",
      group: "extras",
      description: "A short message from the chair or organiser.",
      fields: [
        defineField({ name: "title", type: "string", description: "Empty uses \"Welcome message\"." }),
        defineField({ name: "message", type: "text", rows: 6 }),
        defineField({ name: "name", type: "string" }),
        defineField({ name: "role", type: "string", description: "e.g. \"Conference Chair, University of …\"." }),
        ...imageFields("photo", "Photo"),
      ],
    }),
    defineField({
      name: "awards",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "object",
          name: "award",
          fields: [defineField({ name: "title", type: "string", description: "e.g. \"Best Poster Award\"." }), defineField({ name: "text", type: "text", rows: 2 })],
          preview: { select: { title: "title", subtitle: "text" } },
        }),
      ],
    }),
    defineField({
      name: "pricing",
      title: "Registration fees",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "object",
          name: "priceTier",
          fields: [
            defineField({ name: "name", type: "string", description: "e.g. \"Early bird\"." }),
            defineField({ name: "price", type: "string", description: "e.g. \"USD 699\"." }),
            defineField({ name: "note", type: "string", description: "e.g. \"Until June 30\"." }),
            defineField({ name: "features", title: "Includes", type: "array", of: [{ type: "string" }] }),
            defineField({ name: "highlighted", type: "boolean", initialValue: false }),
          ],
          preview: { select: { title: "name", subtitle: "price" } },
        }),
      ],
    }),
    defineField({
      name: "nextEdition",
      title: "Next edition",
      type: "object",
      group: "extras",
      fields: [
        defineField({ name: "title", type: "string", description: "e.g. \"11th Edition, 2027\"." }),
        defineField({ name: "dates", type: "string" }),
        defineField({ name: "city", type: "string" }),
        defineField({ name: "url", title: "Link", type: "string" }),
      ],
    }),
    defineField({ name: "aboutTitle", title: "About heading", type: "string", description: "Empty uses \"About the conference\".", group: "content" }),
    defineField({
      name: "stats",
      title: "Highlights (numbers)",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "object",
          name: "stat",
          fields: [defineField({ name: "value", type: "string" }), defineField({ name: "label", type: "string" })],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
    }),
    defineField({
      name: "speakers",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "object",
          name: "siteSpeaker",
          fields: [
            defineField({ name: "name", type: "string" }),
            defineField({ name: "role", type: "string", description: "e.g. \"Keynote speaker\" or job title." }),
            defineField({ name: "affiliation", type: "string", description: "University, hospital or company." }),
            defineField({ name: "country", type: "string" }),
            ...imageFields("photo", "Photo"),
          ],
          preview: { select: { title: "name", subtitle: "affiliation", media: "photo" } },
        }),
      ],
    }),
    defineField({
      name: "gallery",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "object",
          name: "galleryPhoto",
          fields: [...imageFields("image", "Photo"), defineField({ name: "caption", type: "string" })],
          preview: { select: { title: "caption", media: "image" } },
        }),
      ],
    }),
    defineField({
      name: "testimonials",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "object",
          name: "siteTestimonial",
          fields: [defineField({ name: "quote", type: "text", rows: 3 }), defineField({ name: "name", type: "string" }), defineField({ name: "role", type: "string" })],
          preview: { select: { title: "name", subtitle: "quote" } },
        }),
      ],
    }),
    defineField({
      name: "sponsors",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "object",
          name: "siteSponsor",
          fields: [defineField({ name: "name", type: "string" }), defineField({ name: "href", title: "Website", type: "url" }), ...imageFields("logo", "Logo")],
          preview: { select: { title: "name", media: "logo" } },
        }),
      ],
    }),
    defineField({
      name: "venue",
      type: "object",
      group: "extras",
      fields: [
        defineField({ name: "name", type: "string" }),
        defineField({ name: "address", type: "string" }),
        defineField({ name: "text", type: "text", rows: 3 }),
        defineField({ name: "mapUrl", title: "Map link", type: "url" }),
        ...imageFields("image", "Venue photo"),
      ],
    }),
    defineField({
      name: "downloads",
      title: "Downloads (abstract book, programme…)",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "object",
          name: "download",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "file", type: "file" }),
            defineField({ name: "url", title: "Or external link", type: "url", description: "Used only when no file is uploaded." }),
            ...imageFields("cover", "Cover image (optional)"),
          ],
          preview: { select: { title: "label", media: "cover" } },
        }),
      ],
    }),
    defineField({
      name: "importantDates",
      title: "Important dates",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "object",
          name: "importantDate",
          fields: [
            defineField({ name: "label", type: "string", description: "e.g. \"Abstract submission deadline\"." }),
            defineField({ name: "date", type: "string", description: "e.g. \"June 30, 2026\"." }),
          ],
          preview: { select: { title: "label", subtitle: "date" } },
        }),
      ],
    }),
    defineField({
      name: "committee",
      title: "Scientific committee",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "object",
          name: "committeeMember",
          fields: [
            defineField({ name: "name", type: "string" }),
            defineField({ name: "role", type: "string", description: "Optional, e.g. \"Chair\"." }),
            defineField({ name: "affiliation", type: "string" }),
            defineField({ name: "country", type: "string" }),
            ...imageFields("photo", "Photo"),
          ],
          preview: { select: { title: "name", subtitle: "affiliation", media: "photo" } },
        }),
      ],
    }),
    defineField({
      name: "program",
      title: "Scientific programme (presentations)",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "object",
          name: "presentation",
          fields: [
            defineField({
              name: "kind",
              title: "Type",
              type: "string",
              options: { list: ["Keynote", "Plenary", "Oral", "Poster", "Workshop", "Panel", "Young Researcher Forum"] },
            }),
            defineField({ name: "mode", type: "string", options: { list: ["In person", "Virtual"], layout: "radio" } }),
            defineField({ name: "title", type: "string" }),
            defineField({ name: "presenter", type: "string" }),
            defineField({ name: "affiliation", type: "string" }),
            defineField({ name: "country", type: "string" }),
            defineField({ name: "day", type: "string", description: "Optional, e.g. \"Day 1\" or \"Oct 22\"." }),
            defineField({ name: "time", type: "string", description: "Optional, e.g. \"10:30–10:50\"." }),
          ],
          preview: { select: { title: "title", subtitle: "presenter" } },
        }),
      ],
    }),
    defineField({
      name: "videos",
      title: "Video reviews",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "object",
          name: "video",
          fields: [defineField({ name: "title", type: "string" }), defineField({ name: "url", title: "YouTube link", type: "url" })],
          preview: { select: { title: "title", subtitle: "url" } },
        }),
      ],
    }),
    defineField({
      name: "accommodation",
      type: "object",
      group: "extras",
      fields: [
        defineField({ name: "title", type: "string", description: "e.g. the hotel name." }),
        defineField({ name: "text", type: "text", rows: 3 }),
        defineField({ name: "link", title: "Booking link", type: "url" }),
        ...imageFields("image", "Photo"),
      ],
    }),
    defineField({
      name: "pastEditions",
      title: "Past editions",
      type: "array",
      group: "extras",
      description: "Earlier editions of this conference. Each opens in a new tab.",
      of: [
        defineArrayMember({
          type: "object",
          name: "pastEdition",
          fields: [
            defineField({ name: "title", type: "string", description: "e.g. \"9th Edition, 2025\"." }),
            defineField({ name: "dates", type: "string" }),
            defineField({ name: "city", type: "string" }),
            defineField({ name: "url", title: "Link", type: "string", description: "A page on this site (/conferences/…) or another website." }),
            ...imageFields("image", "Photo"),
          ],
          preview: { select: { title: "title", subtitle: "city", media: "image" } },
        }),
      ],
    }),

    /* Footer */
    defineField({
      name: "footer",
      type: "object",
      group: "footer",
      fields: [
        defineField({ name: "about", type: "text", rows: 3 }),
        defineField({ name: "email", type: "string" }),
        defineField({ name: "phone", type: "string" }),
        defineField({ name: "whatsapp", title: "WhatsApp number", type: "string", description: "With country code, e.g. +1 312 000 0000. Shows a floating WhatsApp button." }),
        defineField({ name: "address", type: "string" }),
        defineField({
          name: "socials",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "social",
              fields: [defineField({ name: "label", type: "string", description: "LinkedIn, X, YouTube, Instagram, Facebook…" }), defineField({ name: "href", type: "url" })],
            }),
          ],
        }),
      ],
    }),

];

/** "Design" for Conference settings: the theme and layout shared by every conference site. */
export const sharedDesignField = defineField({
  name: "design",
  title: "Design (all conference sites)",
  type: "object",
  description: "Colours, fonts, header, hero, footer and section order used by every conference page.",
  options: { collapsible: true, collapsed: false },
  fields: conferenceSiteFields
    .filter((f) => f.name === "theme" || f.name === "layout")
    // Same fields as on a conference, without its Studio tab.
    .map((f) => ({ ...f, group: undefined, title: f.name === "theme" ? "Theme" : "Layout", description: undefined })),
});
