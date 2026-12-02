// Small helpers kept apart from the conference texts, so menus can use them without loading those.
export type GroupIcon = "stethoscope" | "activity" | "brain" | "ribbon" | "baby" | "heart-pulse";

/** Anchor id for a field group on /conferences, e.g. "Brain & Mind" -> "brain-mind". */
export const groupId = (title: string) => title.toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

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
