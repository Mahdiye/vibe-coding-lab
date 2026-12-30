// Supply the product sidebar with local facet counts, including repeated IDs.
import articles from "./articles.json" with { type: "json" };
const initial = "ai in product design";
const fields = {
  subject: (a) => a.subjects,
  author: (a) =>
    a.authors.map((person) => ({
      id: person.id,
      name: [person.firstName, person.middleName, person.lastName]
        .filter(Boolean)
        .join(" "),
    })),
  keyword: (a) => a.keywords,
  journalTitle: (a) => [{ id: a.journal.id, name: a.journal.title }],
};
const codes = {
  subject: "subjectIds",
  author: "authorIds",
  keyword: "keywordIds",
  journalTitle: "journalIds",
};
export function matchingArticles({
  search,
  searchQuery,
  startYear,
  endYear,
  journalTitle,
  authorName,
  ...ids
}) {
  const query = (search ?? searchQuery ?? "").trim().toLowerCase();
  return articles.filter((a) => {
    if (a.publishYear < startYear || a.publishYear > endYear) return false;
    const authors = fields.author(a).map((o) => o.name.toLowerCase());
    if (
      authorName &&
      !authors.some((s) => s.includes(authorName.toLowerCase()))
    )
      return false;
    if (
      journalTitle &&
      !a.journal.title.toLowerCase().includes(journalTitle.toLowerCase())
    )
      return false;
    const text = [
      a.title,
      a.journal.title,
      ...authors,
      ...a.keywords.map((k) => k.name),
      a.doi,
    ]
      .join(" ")
      .toLowerCase();
    if (query !== initial && !query.split(/\s+/).every((w) => text.includes(w)))
      return false;
    return Object.keys(fields).every(
      (key) =>
        !ids[codes[key]]?.length ||
        fields[key](a).some((o) => ids[codes[key]].includes(o.id)),
    );
  });
}
export function options(rows, type) {
  const result = new Map();
  for (const row of rows)
    for (const { id, name } of fields[type](row)) {
      const count = Number(result.get(id)?.count ?? 0) + 1;
      result.set(id, { id: String(id), label: name, count: String(count) });
    }
  return [...result.values()].sort((a, b) => Number(b.count) - Number(a.count));
}
const allNames = Object.fromEntries(
  Object.keys(fields).map((type) => [
    (type === "subject" ? "category" : type) + "Names",
    options(articles, type).map((o) => ({ code: o.id, name: o.label })),
  ]),
);
export async function searchArticlesFacets({
  facetType,
  searchTerm,
  limit = 20,
  ...filters
}) {
  return options(matchingArticles(filters), facetType)
    .filter((o) =>
      o.label.toLowerCase().includes(searchTerm.trim().toLowerCase()),
    )
    .slice(0, limit);
}

export function selectedNames({
  selectedCategories,
  selectedKeywords,
  selectedAuthors,
  selectedJournalTitles,
}) {
  const names = (key, values) =>
    allNames[key].filter((o) => values.includes(o.code));
  return {
    categoryNames: names("categoryNames", selectedCategories),
    keywordNames: names("keywordNames", selectedKeywords),
    authorNames: names("authorNames", selectedAuthors),
    journalTitleNames: names("journalTitleNames", selectedJournalTitles),
  };
}
