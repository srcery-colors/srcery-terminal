import assert from "node:assert/strict";
import test from "node:test";
import { palette } from "../palette.ts";
import { kitty } from "./kitty.ts";

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const c = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

test("Kitty keeps syntax and inactive tab text readable on dark surfaces", () => {
  const colors = Object.fromEntries(
    Array.from(
      kitty(palette).matchAll(/^(\w+)[ \t]+(#[\da-f]{6})$/gim),
      ([, key, hex]) => [key, hex],
    ),
  );
  assert.equal(colors.inactive_tab_foreground, colors.color8);
  for (const fg of ["color1", "color4", "color5", "color8"]) {
    for (const bg of ["background", "inactive_tab_background"]) {
      const ratio =
        (luminance(colors[fg]) + 0.05) / (luminance(colors[bg]) + 0.05);
      assert.ok(ratio >= 4.5, `${fg} on ${bg} has contrast ${ratio}`);
    }
  }
});
