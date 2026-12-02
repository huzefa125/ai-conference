import { getContent } from "@/lib/content";
import { absoluteUrl, SITE_NAME } from "@/lib/seo";

/** Plain-text site guide for AI assistants (llmstxt.org). */
export async function GET() {
  const { posts, conferences, footer } = await getContent();
  const link = (title: string, path: string, note: string) => `- [${title}](${absoluteUrl(path)}): ${note}`;
  const body = [
    `# ${SITE_NAME}`,
    `> ${footer.blurb}`,
    "## Main pages",
    [
      link("Home", "/", "The flagship summit: programme, speakers, agenda and travel"),
      link("About", "/about", "Who runs the event and how the programme is built"),
      link("Conferences", "/conferences", "All specialty conferences"),
      link("Blog", "/blog", "News and practical tips"),
      link("Contact", "/contact", "Tickets, speaking, sponsorship and group bookings"),
    ].join("\n"),
    "## Conferences",
    conferences.filter((c) => c.published).map((c) => link(c.name, `/conferences/${c.slug}`, c.tagline)).join("\n"),
    "## Blog posts",
    posts.map((p) => link(p.title, `/blog/${p.slug}`, p.excerpt)).join("\n"),
  ].join("\n\n");
  return new Response(`${body}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
