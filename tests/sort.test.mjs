import assert from "node:assert/strict";
import test from "node:test";
import { options, orderJournals, journals } from "../src/sort.ts";

const expected = {
  "Latest issue (Newest first)": [42, 103, 9, 17],
  "Latest issue (Oldest first)": [17, 9, 103, 42],
  "Title (A–Z)": [103, 17, 42, 9],
  "Title (Z–A)": [9, 42, 17, 103],
  "ID (Low → High)": [9, 17, 42, 103],
  "ID (High → Low)": [103, 42, 17, 9],
};

for (const option of options) {
  test(option.label, () => {
    const original = [...journals];
    assert.deepEqual(orderJournals(option).map(journal => journal.id), expected[option.label]);
    assert.deepEqual(journals, original);
  });
}
