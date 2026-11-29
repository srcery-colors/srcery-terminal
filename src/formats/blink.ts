import type { Palette } from "../palette.ts";
import { ansi16 } from "../terminal.ts";

export const blink = (p: Palette): string => {
  const palette = ansi16(p)
    .map((color) => `\t"${color.hex}"`)
    .join(",\n");

  return `// srcery_blink.js
// Colorscheme for the Blink shell: https://blink.sh

t.prefs_.set("color-palette-overrides", [
${palette}
]);

t.prefs_.set("foreground-color", "${p.bright_white.hex}");
t.prefs_.set("background-color", "${p.black.hex}");
t.prefs_.set("cursor-color",     "${p.bright_yellow.hex}");
`;
};
