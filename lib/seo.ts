import type { Metadata } from "next";

/** Public address of the site. Set NEXT_PUBLIC_SITE_URL in the host; on Vercel the production domain is the fallback. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://ai-conference-website.vercel.app")
).replace(/\/$/, "");

export const SITE_NAME = "Atlas Conferences & Events";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

const OG_IMAGE = { url: "/og.jpg", width: 1200, height: 630, alt: "Atlas Global Summit 2026, Hyderabad" };

/** Title, description, canonical URL and social cards for one page. */
export function pageMeta({
  title,
  description,
  path,
  image,
  keywords,
  article,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
  article?: { publishedTime: string; authors: string[] };
}): Metadata {
  const images = image ? [{ url: image, alt: title }] : [OG_IMAGE];
  const og = { title, description, url: path, siteName: SITE_NAME, locale: "en_US", images };
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: article ? { ...og, type: "article", ...article } : { ...og, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: absoluteUrl(x.path) })),
  };
}
