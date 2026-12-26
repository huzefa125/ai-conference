import type { Conference } from "@/lib/data/conference-pages";
import { pageMeta } from "@/lib/seo";

const confirmed = (value?: string) => value && !/\[|to be announced|to be confirmed|\btba\b/i.test(value) ? value.trim() : "";

/** Search metadata follows the same conference record as the visible event details. */
export function conferenceMeta(c: Conference) {
  const year = c.year && !c.name.includes(String(c.year)) ? String(c.year) : "";
  const place = confirmed(c.city);
  const title = [c.name, year, place].filter(Boolean).join(" | ");
  const status = c.status === "concluded" ? "Past conference" : c.status === "upcoming" ? "Upcoming conference" : "Conference";
  const description = [status, confirmed(c.edition), confirmed(c.field), year || (c.year ? String(c.year) : ""), place].filter(Boolean).join(" · ");
  return pageMeta({ title, description: `${description}. Explore ${c.name}, its program and event details.`, path: `/conferences/${c.slug}`, image: c.image || undefined });
}
