export const stories = [
  { id: 42, title: "The last ferry", date: "2026-06-24", cover: "sea" },
  { id: 103, title: "A walk through Kyoto", date: "2026-06-18", cover: "sun" },
  { id: 9, title: "Windows of Lisbon", date: "2026-06-12", cover: "city" },
  { id: 17, title: "Beyond the pines", date: "2026-06-05", cover: "forest" },
] as const;

export const options = [
  { field: "date", label: "Date (Newest first)", descending: true },
  { field: "date", label: "Date (Oldest first)", descending: false },
  { field: "title", label: "Title (A–Z)", descending: false },
  { field: "title", label: "Title (Z–A)", descending: true },
  { field: "id", label: "ID (Low → High)", descending: false },
  { field: "id", label: "ID (High → Low)", descending: true },
] as const;
export type SortOption = (typeof options)[number];

export function orderStories(sort: SortOption) {
  return [...stories].sort((a, b) => {
    const diff = sort.field === "id" ? a.id - b.id : a[sort.field].localeCompare(b[sort.field], "en");
    return sort.descending ? -diff : diff;
  });
}
