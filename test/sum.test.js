import assert from "node:assert/strict";
import { test } from "node:test";
import { sum } from "../src/sum.js";

test("adds positive numbers", () => {
  assert.equal(sum(1, 2), 3);
});

test("adds negative numbers", () => {
  assert.equal(sum(-1, -2), -3);
});
