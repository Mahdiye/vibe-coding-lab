import { test } from "node:test";
import assert from "node:assert/strict";
import {
  matchingArticles,
  options,
  selectedNames,
  searchArticlesFacets,
} from "../ekb-preview/facets.mjs";
test("The EKB facets narrow the sample and label only selected tags", async () => {
  const rows = matchingArticles({ search: "ai in product design" });
  assert.equal(rows.length, 5);
  const keyword = options(rows, "keyword").find(
    (o) => o.label === "Product Design",
  );
  assert.equal(keyword.count, "2");
  const filter = { keywordIds: [Number(keyword.id)] };
  assert.equal(matchingArticles(filter).length, 2);
  assert.equal(matchingArticles({ ...filter, startYear: 2024 }).length, 1);
  assert.equal(
    selectedNames({
      selectedCategories: [],
      selectedAuthors: [],
      selectedKeywords: [keyword.id],
      selectedJournalTitles: [],
    }).keywordNames.length,
    1,
  );
  assert.deepEqual(
    (
      await searchArticlesFacets({
        ...filter,
        facetType: "journalTitle",
        searchTerm: "international",
      })
    ).map((o) => o.count),
    ["2"],
  );
});
test("Subjects, text, and author search are combined", async () => {
  const [subject] = await searchArticlesFacets({
    facetType: "subject",
    searchTerm: "Urban",
  });
  assert.equal(
    matchingArticles({ subjectIds: [Number(subject.id)] }).length,
    1,
  );
  assert.equal(
    matchingArticles({ authorName: "jackson", search: "interior" }).length,
    1,
  );
  assert.equal(
    matchingArticles({ journalTitle: "international", search: "interior" })
      .length,
    0,
  );
});
