import assert from "node:assert/strict";
import test from "node:test";
import { double, lower, sub } from "./color.ts";

test("lower lowercases hex values", () => {
  assert.equal(lower("#FCE8C3"), "#fce8c3");
});

test("double repeats each byte, not each nibble", () => {
  assert.equal(double("#121110"), "#121211111010");
  assert.equal(double("#FCE8C3"), "#fcfce8e8c3c3");
  assert.equal(double("#abcdef"), "#ababcdcdefef");
});

test("sub strips the leading hash by default", () => {
  assert.equal(sub("#EF2F27"), "ef2f27");
});
