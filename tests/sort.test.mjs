import assert from "node:assert/strict";
import test from "node:test";
import { options, orderStories, stories } from "../src/sort.ts";

const expected = {
  "Date (Newest first)": [42, 103, 9, 17],
  "Date (Oldest first)": [17, 9, 103, 42],
  "Title (A–Z)": [103, 17, 42, 9],
  "Title (Z–A)": [9, 42, 17, 103],
  "ID (Low → High)": [9, 17, 42, 103],
  "ID (High → Low)": [103, 42, 17, 9],
};

for (const option of options) {
  test(option.label, () => {
    const original = [...stories];
    assert.deepEqual(orderStories(option).map(story => story.id), expected[option.label]);
    assert.deepEqual(stories, original);
  });
}
