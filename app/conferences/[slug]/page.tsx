import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { ConferenceSite } from "@/components/conference-site/site";
import { conferenceMeta } from "@/lib/conference-seo";
import { conferenceGraph } from "@/lib/structured-data";
import { getContent } from "@/lib/content";
import { ORGANIZER } from "@/lib/data/conference-common";
import { resolveDesign } from "@/lib/data/conference-site";

/*
 * Conference page, opened in a new tab from /conferences and the menus. Each conference is its own website:
 * no Atlas navbar or footer. All conference sites share one design (Sanity:
 * "Conference settings → Design"); a conference can override single values in its "Theme & layout" tab.
 * Unknown facts (dates, city, fees, speakers) are never invented: they read "to be added/announced".
 */

/** Published conferences, in Sanity order. */
async function publishedConferences() {
  return (await getContent()).conferences.filter((c) => c.published);
}

export async function generateStaticParams() {
  return (await publishedConferences()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/conferences/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const c = (await publishedConferences()).find((x) => x.slug === slug);
  if (!c) return { title: `Conference not found | ${ORGANIZER}` };
  return conferenceMeta(c);
}

/** The browser bar takes the conference's own background colour, so the tab feels like a separate site. */
export async function generateViewport(props: PageProps<"/conferences/[slug]">): Promise<Viewport> {
  const { slug } = await props.params;
  const { conferences, conferenceSettings } = await getContent();
  const c = conferences.find((x) => x.published && x.slug === slug);
  return c ? { themeColor: resolveDesign(conferenceSettings.design, c).theme.background } : {};
}

export default function ConferencePageRoute(props: PageProps<"/conferences/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ConferenceContent params={props.params} />
    </Suspense>
  );
}

async function ConferenceContent({ params }: { params: PageProps<"/conferences/[slug]">["params"] }) {
  const { slug } = await params;
  const { conferences, conferenceSettings } = await getContent();
  const c = conferences.find((x) => x.published && x.slug === slug);
  if (!c) notFound();

  return (
    <>
      <ConferenceSite conference={c} settings={conferenceSettings} related={conferences.filter((other) => other.published && other.slug !== c.slug && c.field && other.field.toLowerCase() === c.field.toLowerCase()).slice(0, 4)} />
      <JsonLd data={conferenceGraph(c)} />
    </>
  );
}
