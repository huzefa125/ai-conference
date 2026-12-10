// Small helpers kept apart from the conference texts, so menus can use them without loading those.
export type GroupIcon = "stethoscope" | "activity" | "brain" | "ribbon" | "baby" | "heart-pulse";

/** Anchor id for a field group on /conferences, e.g. "Brain & Mind" -> "brain-mind". */
export const groupId = (title: string) => title.toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Conferences grouped by year, newest first, in their own order within a year. A conference without a year
 * takes it from its dates or slug (e.g. "...-2025"); any still without one go last under "Other".
 */
export function conferencesByYear<T extends { year?: number; dates?: string; slug: string }>(list: T[]) {
  const yearOf = (c: T) => c.year || Number((`${c.dates ?? ""} ${c.slug}`.match(/\b(20\d\d)\b/) ?? [])[1]) || 0;
  const years = new Map<number, T[]>();
  for (const c of list) years.set(yearOf(c), [...(years.get(yearOf(c)) ?? []), c]);
  return [...years.entries()]
    .sort(([a], [b]) => (b || -1) - (a || -1))
    .map(([year, items]) => ({ year, title: year ? String(year) : "Other", items }));
}

/** Published conferences grouped by their field group, keeping the order of first appearance. */
export function groupConferences<T extends { group: string; groupIcon: GroupIcon }>(list: T[]) {
  const groups: { title: string; icon: GroupIcon; items: T[] }[] = [];
  for (const c of list) {
    const g = groups.find((x) => x.title === c.group);
    if (g) g.items.push(c);
    else groups.push({ title: c.group, icon: c.groupIcon, items: [c] });
  }
  return groups;
}
