import assert from "node:assert/strict";
import test from "node:test";
import { bestInk, contrast, planAccess, reviewDraft, seatPrice, taken, team, together } from "../src/experiments.ts";

test("Only the hours contradict the gallery brief", () => {
  assert.deepEqual(reviewDraft([]).filter(f => f.mismatch).map(f => f.field), ["Hours"]);
  assert.ok(reviewDraft(["Admission"]).some(f => f.mismatch));
});

test("Using the source resolves the mismatch without altering the draft", () => {
  const revised = reviewDraft(["Hours"]);
  assert.ok(revised.every(f => f.text === f.source));
  assert.equal(revised.find(f => f.field === "Hours").text, "10 am – 6 pm");
  assert.equal(reviewDraft([]).find(f => f.field === "Hours").text, "10 am – 8 pm");
});

test("Bulk access skips the owner and existing editors, even with every name selected", () => {
  const before = structuredClone(team);
  const { changes, next } = planAccess(team, team.map(m => m.name), "Editor");
  assert.deepEqual(changes.map(m => m.name), ["Sam Park", "Luca Hale"]);
  assert.deepEqual(next.map(m => m.role), ["Owner", "Editor", "Editor", "Editor"]);
  assert.deepEqual(team, before);
});

test("A role change affects only selected members and repeating it is a no-op", () => {
  const selected = ["Ada Gray"];
  const { next } = planAccess(team, selected, "Viewer");
  assert.deepEqual(next.map(m => m.role), ["Owner", "Viewer", "Viewer", "Viewer"]);
  assert.equal(planAccess(next, selected, "Viewer").changes.length, 0);
  assert.equal(planAccess(team, [], "Editor").changes.length, 0);
});

test("Black on white is 21:1 and identical colors have no contrast", () => {
  assert.equal(contrast("#ffffff", "#000000"), 21);
  assert.equal(contrast("#ababab", "#ababab"), 1);
});

test("Compare the unrounded ratio at the AA boundary", () => {
  assert.ok(contrast("#767676", "#ffffff") >= 4.5);
  assert.ok(contrast("#777777", "#ffffff") < 4.5);
  assert.ok(contrast("#ffffff", "#767677") >= 4.5);
});

test("The suggested text color passes on each preset and mid-gray", () => {
  for (const fill of ["#ea815c", "#fec96b", "#97d2b6", "#236456", "#6241a0", "#17354b", "#777777"]) {
    assert.ok(contrast(fill, bestInk(fill)) >= 4.5);
  }
  assert.throws(() => contrast("#ffffff00", "#000000"));
});

test("Suggestions stay in one row and respect unavailable seats", () => {
  assert.deepEqual(together(3), ["C1", "C2", "C3"]);
  const alternative = together(3, new Set([...taken, "C2"]));
  assert.deepEqual(alternative, ["E4", "E5", "E6"]);
});

test("Consecutive seat numbers across the aisle never form a group", () => {
  assert.deepEqual(together(4, new Set()), []);
  const onlyMiddle = new Set(["A", "B", "C", "D", "E"].flatMap(r => [1,2,5,6].map(n => r+n)));
  assert.deepEqual(together(2, onlyMiddle), []);
});

test("Ticket totals include the premium row", () => {
  assert.equal(["A3", "A4", "E1"].reduce((total, id) => total + seatPrice(id), 0), 40);
});
