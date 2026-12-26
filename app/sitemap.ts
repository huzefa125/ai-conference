import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

/** Every public page. Images are listed so conference banners and post photos can show in image search. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { posts, conferences } = await getContent();
  // Next writes <loc> and <image:loc> without XML-escaping, so a raw "&" (e.g. image CDN query strings)
  // makes the whole sitemap invalid. Escape here.
  const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const images = (src?: string) => (src ? [xml(absoluteUrl(src))] : undefined);
  return [
    { url: absoluteUrl("/"), images: images("/og.jpg") },
    ...["/about", "/conferences", "/blog", "/contact"].map((p) => ({ url: absoluteUrl(p) })),
    ...conferences.filter((c) => c.published).map((c) => ({ url: absoluteUrl(`/conferences/${c.slug}`), images: images(c.image) })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), images: images(p.image) })),
  ];
}
