import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { posts, conferences } = await getContent();
  return [
    ...["/", "/about", "/conferences", "/blog", "/contact"].map((p) => ({ url: absoluteUrl(p) })),
    ...conferences.filter((c) => c.published).map((c) => ({ url: absoluteUrl(`/conferences/${c.slug}`) })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.date })),
  ];
}
