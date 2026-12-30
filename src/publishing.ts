// A fixed reporting day keeps the sample reproducible across time zones.
export const reportDay = "2026-08-15";
export const schedules = [
  { journal: 42, cycle: "Monthly", due: "2026-07-24", enabled: true },
  { journal: 103, cycle: "Quarterly", due: "2026-09-18", enabled: true },
  { journal: 9, cycle: "Every two months", due: "2026-08-12", enabled: true },
  { journal: 17, cycle: "Quarterly", due: "2026-09-05", enabled: false },
];

export function daysLate(due: string, asOf = reportDay) {
  return Math.max(0, (Date.parse(asOf) - Date.parse(due)) / 86400000);
}

export const articles = [
  { id: 1, journal: 103, title: "Street trees and summer heat", author: "R. Ellis", note: "A comparison of midday shade on twelve city streets. The authors pair canopy maps with temperature readings at walking height." },
  { id: 2, journal: 42, title: "Where the tide meets the street", author: "T. Hale", note: "A study of how coastal neighborhoods redraw walking routes when high tides cover the lower promenade." },
  { id: 3, journal: 9, title: "A field guide to canopy gaps", author: "M. Soto", note: "The team compares aerial surveys with observations from forest paths to map how breaks in the canopy change light levels." },
  { id: 4, journal: 17, title: "Measuring shade on foot", author: "J. Park", note: "A repeatable method for recording heat and shade along a walking route, including a checklist for comparing seasons." },
];
export function findArticles(query: string, saved: number[], savedOnly: boolean) {
  const words = query.toLowerCase().trim().split(/\s+/);
  return articles.filter(a => (!savedOnly || saved.includes(a.id)) &&
    words.every(word => [a.title, a.note, a.author].join(" ").toLowerCase().includes(word)));
}

export const reviewers = [
  { name: "Ana Vela", topic: "Urban climate", active: 1, capacity: 3, conflict: false },
  { name: "Jules Lin", topic: "Tree canopy", active: 2, capacity: 4, conflict: false },
  { name: "Ida West", topic: "Urban climate", active: 0, capacity: 3, conflict: true },
  { name: "Rowan Day", topic: "Thermal mapping", active: 3, capacity: 3, conflict: false },
  { name: "Nico Bell", topic: "Field methods", active: 1, capacity: 2, conflict: false },
];
export function blocker(person: typeof reviewers[number]) {
  if (person.conflict) return "Co-author conflict";
  if (person.active >= person.capacity) return "At capacity";
  return "";
}
export function changeSelection(names: string[], name: string) {
  if (names.includes(name)) return names.filter(n => n !== name);
  const person = reviewers.find(r => r.name === name);
  return person && !blocker(person) && names.length < 2 ? [...names, name] : names;
}

export const scopes = [
  { journal: 103, subjects: ["Cities", "Forests"], limit: 5000, open: true },
  { journal: 9, subjects: ["Forests", "Cities"], limit: 8000, open: false },
  { journal: 42, subjects: ["Coasts"], limit: 6500, open: true },
  { journal: 17, subjects: ["Forests", "Coasts", "Cities"], limit: 3500, open: true },
];
export function assessFit(scope: typeof scopes[number], subject: string, words: number, openOnly: boolean) {
  const gaps: string[] = [];
  if (!scope.subjects.includes(subject)) gaps.push("Outside scope");
  if (words > scope.limit) gaps.push((words - scope.limit).toLocaleString("en-US") + " words over");
  if (openOnly && !scope.open) gaps.push("Subscription only");
  return gaps;
}
