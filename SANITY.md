# Editing the site with Sanity

All site content can be edited in Sanity Studio. Any field left empty in Sanity uses the built-in content in `lib/data/*.ts`, so nothing on the page goes blank.

## Where the Studio lives

The Studio is **not part of the public site**: there is no `/studio` page on the website. It is hosted by Sanity instead.

| Where | How |
| --- | --- |
| **Hosted (for editors)** | `https://<your-name>.sanity.studio`. Publish it with `npm run studio:deploy` (run `npx sanity login` first). The first deploy asks you to pick the name; to fix it in code, set `studioHost` in `sanity.cli.ts`. Redeploy after changing the schema or `sanity.config.ts`. |
| **Local (for developers)** | `npm run studio` starts it at http://localhost:3333. |

Editors sign in with their Sanity account. Invite them in sanity.io/manage → your project → **Members**.

## How publishing works: the site is static

Content is read from Sanity **once, during `npm run build`**, and baked into static pages. The live site never asks Sanity for content, so it is fast and keeps working even if Sanity is down.

**Publishing in the Studio does not change the live site by itself.** To put changes live:

1. Publish your changes in the Studio.
2. Run a new build and deploy it (`npm run build`, or trigger a deploy on your host).

- **Local preview:** `npm run dev` picks up published changes when you reload the page.
- **Failed builds:** if Sanity cannot be reached during a build, the build stops with an error instead of deploying the built-in content.
- **Static guarantee:** the root layout sets `ensureStatic = "navigation"`, so the build also fails if anyone adds code that would render per request.

**Optional: rebuild automatically on publish.** Most hosts (Vercel, Netlify, Cloudflare Pages) offer a *deploy hook* URL that starts a build. Create a webhook in sanity.io/manage → **API → Webhooks**, pointing at that URL (dataset `production`, triggers Create/Update/Delete, method `POST`). Each publish then starts a fresh build.

## One-time setup

1. **Create a project.** Go to [sanity.io/manage](https://www.sanity.io/manage) and create a free project. Choose the `production` dataset.
2. **Connect it.** Copy `.env.local.example` to `.env.local` and set your project ID twice: `NEXT_PUBLIC_SANITY_PROJECT_ID` (read by the website) and `SANITY_STUDIO_PROJECT_ID` (read by the Studio). Restart `npm run dev`. Set the `NEXT_PUBLIC_` variables in your host's build environment too.
3. **Allow the local Studio to talk to Sanity.** In sanity.io/manage → your project → **API → CORS origins**, add `http://localhost:3333` with **Allow credentials** ticked. The hosted `*.sanity.studio` address is allowed automatically when you deploy it.
4. **Import the current content**, so editors start from what is on the site today:
   ```bash
   npx sanity login
   npx sanity exec scripts/seed-sanity.ts --with-user-token
   ```
   Re-running it is safe: documents that already exist are left alone. Adding `-- --replace` overwrites them with the built-in content, which **discards edits made in the Studio**.
5. **Rebuild** to put the imported content live (see "How publishing works" above).
6. **Deploy the Studio** for editors: `npm run studio:deploy` (see "Where the Studio lives" above).

## Editing content from code (the seeder)

If you prefer to keep content in the code, edit the data files and push them to Sanity:

1. Edit the right file in `lib/data/`:
   | File | Content |
   | --- | --- |
   | `speakers.ts` | Speakers |
   | `agenda.ts` | Agenda days, sessions, track names |
   | `tickets.ts` | Tickets |
   | `blog.ts` | Blog posts |
   | `conferences.ts` | Conferences |
   | `testimonials.ts` | Testimonials |
   | `sticky-cards.ts` | "Your three days" cards |
   | `how-it-works.ts` | How it works |
   | `pages.ts` | About and Contact pages |
   | `site.ts` | Event details and stats, why attend, travel, call for speakers, sponsors, FAQs, experience photos, footer |
2. Push it to Sanity: `npm run sanity:push`
3. Rebuild and deploy so the live site updates (redeploy in Vercel, or commit and merge to `main`).

**What `sanity:push` overwrites.** It replaces every document it manages with the content in the files, so edits made in the Studio to those documents are lost. Pick one place to edit, the files or the Studio, rather than mixing both.

**What it leaves alone.** Documents created in the Studio that do not exist in the files (for example a new speaker added there) are not removed.

`npm run sanity:seed` is the gentle version: it only creates documents that do not exist yet.

## What editors can change

| In the Studio | Where it shows on the site |
| --- | --- |
| **Site settings → Event** | Event dates and city details, the 3 / 5 / 1,000+ stats |
| **Site settings → Home sections** | Why attend, Plan your trip, Call for speakers, How it works |
| **Site settings → Footer & contact** | Footer brand, email, phone, city, social and legal links |
| **About page**, **Contact page** | Those pages |
| Speakers, Agenda days, Tracks, Tickets, Sponsors, FAQs, Testimonials | Their home page sections (Speakers also feed the hero avatars) |
| Blog posts | /blog, the blog section on the home page, the navbar menu |
| Conferences | /conferences and the navbar menu (the first one is shown as the flagship). Each conference page opens in a new tab as its own website (see below) |
| Highlight cards, Experience photos | "Your three days" and "The experience" sections |

**Notes for editors**
- **Images:** upload an image, or paste an external URL. An uploaded image is used if both are set.
- **Order:** lists are shown by **Sort order**, lowest number first.
- **Lists replace the built-in ones.** Once a list has at least one entry in Sanity (for example one speaker), only the Sanity entries are shown. Deleting all entries brings the built-in list back.
- **Blog text** is shown as plain paragraphs. Bold, links and headings in the editor are not rendered yet.
- **Still in code:** the hero headline, the keynote statement and the About page's highlighted sentence are part of the design, so they are not in the Studio.

## Conference sites (each conference looks like its own website)

Clicking a conference on /conferences or in the menu opens `/conferences/<slug>` in a **new tab**. That page has no Atlas navbar or footer: it has its own header, hero and footer. Each conference has **its own colours and layout**, taken from its real brand (see `lib/data/magnus/brand-colors.json`; re-extract from the logos with `node scripts/extract-brand-colors.mjs`). Anything a conference leaves empty falls back to the shared design.

**The shared design** lives in **Conference settings → Design (all conference sites)**:

| Field | What it controls |
| --- | --- |
| **Theme** | Nine colours (primary, text on primary, accent, background, surface, text, muted text, dark, text on dark), heading font, body font, corners (sharp / soft / round) |
| **Layout** | Header (classic / centered / dark), hero (split / centered / full bleed), footer (columns / band / minimal), and **Sections and order**: drag to reorder, remove to hide |

Change it once and every conference page follows. Abstract formats, registration and FAQ text are also shared and live in Conference settings.

**Each Conference document** holds that conference's own content:

| Tab | What it controls |
| --- | --- |
| **Main** | Name, dates, city, status, hero image, plus **Edition**, **Year**, **Logo** (shown in the header) and **Header button** |
| **Extra sections** | About heading, announcement bar (empty shows "Hybrid event…" for hybrid conferences), welcome message from the chair, numbers band, important dates, downloads (event book, programme, with optional cover), scientific programme (type, in person/virtual, title, presenter, affiliation, country, day, time), scientific committee, speakers (with affiliation and country), gallery, video reviews (YouTube links), testimonials, sponsors, venue, accommodation, past editions (open in a new tab), awards, registration fee tiers, next edition. Each is hidden while empty. Long lists (committee, speakers, gallery) show the first few with a "View all" button |
| **Footer** | Footer text, email, phone, WhatsApp (also shows a floating WhatsApp button), address, social links |
| **Theme & layout** | Each conference's own colours (taken from its real logo), heading font, corners, header, hero and footer. Any field left empty falls back to the shared design. **Section names** renames sections for this conference |

- **Every conference starts with all sections filled** from shared content: its own sessions (also laid out as a three-day programme), stand-in speakers, committee roles, the important-dates template, awards, abstract guidelines and review process, registration categories, venue and accommodation notes, partner logos and photos. Names, dates and fees that are not confirmed read "To be announced". Run `npm run sanity:push` to copy this into Sanity, then replace it with real details. Testimonials stay empty until you add real, permissioned quotes.
- Abstract guidelines, review process, registration categories, fee deadlines, payment, group discount and cancellation text are shared: edit them in **Conference settings**.
- **Sections and order:** if you set this list, sections added to the site later will not show until you add them to the list.
- The header shows the first five section links; the rest are under **More**.
- **Status** switches the wording: *Concluded* shows "Past edition", "Explore the recap" and "Get notified"; *Upcoming* shows "Register" and "Submit abstract".


## Partner conferences (Magnus Group, Precision Global Conferences)

The conferences on the site are real past editions from our partners: 17 from Magnus Group (`lib/data/magnus`) and 30 from Precision Global Conferences (`lib/data/precision`). The data was collected from each conference's own website. `lib/data/partner-conferences.ts` turns it into conference pages.

- **Images and PDFs are stored on our site** in `public/conferences/<slug>/`, so nothing depends on the partners' servers. After adding or changing data, run `node scripts/download-conference-assets.mjs` (downloads new files, retries failed ones), then `node scripts/optimize-conference-images.mjs` (shrinks large photos).
- **Each conference has its own colours**, from its own logo where it has one. They are in `brand-colors.json` in each folder. `node scripts/extract-brand-colors.mjs` adds colours for new conferences and keeps hand-edited ones.
- `npm run sanity:push` copies all of this into Sanity (and unpublishes conferences that are no longer in the code). After that, edit in the Studio.

## Files

- `sanity.config.ts`: Studio setup (sidebar, the three one-off pages)
- `sanity.cli.ts`: Sanity CLI settings (project, dataset, hosted Studio name)
- `sanity/schemaTypes/`: the editing forms
- `lib/content-build.ts`: the query, and how Sanity content is merged with the built-in content
- `lib/content.ts`: build-time fetch used by pages (`getContent()`)
- `components/content-provider.tsx`: `useContent()` for client components
- `scripts/seed-sanity.ts`: content import
