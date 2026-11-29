import assert from "node:assert/strict";
import test from "node:test";
import { doubleBytes, lower, stripHash } from "./color.ts";

test("lower lowercases hex values", () => {
  assert.equal(lower("#FCE8C3"), "#fce8c3");
});

test("doubleBytes repeats each byte, not each nibble", () => {
  assert.equal(doubleBytes("#121110"), "#121211111010");
  assert.equal(doubleBytes("#FCE8C3"), "#fcfce8e8c3c3");
  assert.equal(doubleBytes("#abcdef"), "#ababcdcdefef");
});

test("stripHash strips the leading hash", () => {
  assert.equal(stripHash("#EF2F27"), "ef2f27");
});
