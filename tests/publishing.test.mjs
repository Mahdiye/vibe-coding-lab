import test from "node:test";
import assert from "node:assert/strict";
import { assessFit, blocker, changeSelection, daysLate, findArticles, reviewers, schedules, scopes } from "../src/publishing.ts";

test("Publication delays are independent of journal access", () => {
  const overdue = schedules.filter(s => daysLate(s.due) > 0);
  assert.deepEqual(overdue.map(s => daysLate(s.due)), [22, 3]);
  assert.ok(overdue.every(s => s.enabled));
});

test("Future issues and issues due today are on time", () => {
  assert.equal(daysLate("2026-08-15"), 0);
  assert.equal(daysLate("2026-09-18"), 0);
});

test("Search combines terms in the title, author and abstract", () => {
  assert.deepEqual(findArticles("  ELLIS   shade ", [], false).map(a => a.id), [1]);
  assert.equal(findArticles("shade", [], false).length, 2);
  assert.equal(findArticles("reef", [], false).length, 0);
});

test("Saved articles are filtered without changing bookmarks", () => {
  const saved = [1, 2];
  assert.deepEqual(findArticles("shade", saved, true).map(a => a.id), [1]);
  assert.equal(findArticles("", saved, true).length, 2);
  assert.equal(findArticles("", [], true).length, 0);
});

test("Conflicts and full workloads block reviewer selection", () => {
  assert.equal(blocker(reviewers[2]), "Co-author conflict");
  assert.equal(blocker(reviewers[3]), "At capacity");
  for (const p of reviewers.slice(2,4)) assert.deepEqual(changeSelection([], p.name), []);
});

test("An editor must remove one of two selections before adding another", () => {
  const [a,b,,,c] = reviewers.map(r => r.name);
  const pair = changeSelection([a], b);
  assert.deepEqual(changeSelection(pair, c), [a,b]);
  assert.deepEqual(changeSelection(changeSelection(pair, a), c), [b,c]);
});

test("A manuscript at the limit fits, and exceeding it shows the exact difference", () => {
  assert.deepEqual(assessFit(scopes[0], "Cities", 5000, true), []);
  assert.deepEqual(assessFit(scopes[0], "Cities", 6000, true), ["1,000 words over"]);
});

test("Access and subject constraints both contribute to the result", () => {
  assert.deepEqual(assessFit(scopes[1], "Coasts", 4000, true), ["Outside scope","Subscription only"]);
  assert.ok(scopes.every(s => assessFit(s, "Cities", 6000, true).length > 0));
  assert.equal(scopes.filter(s => !assessFit(s, "Cities", 4500, false).length).length, 2);
});
