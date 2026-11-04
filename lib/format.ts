import { categories, tags } from "./site";

/** "2026-11-04" → "2026年11月4日" */
export function formatDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  return `${y}年${m}月${d}日`;
}

export function categoryLabel(slug: string) {
  return categories.find((c) => c.slug === slug)?.label ?? slug;
}

export function tagLabel(slug: string) {
  return tags.find((t) => t.slug === slug)?.label ?? slug;
}
