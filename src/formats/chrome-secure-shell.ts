import type { Palette } from "../palette.ts";
import { lower } from "../color.ts";
import { ansi16, terminal } from "../terminal.ts";

export const chromeSecureShell = (p: Palette): string => {
  const palette = ansi16(p)
    .map((color) => `  "${lower(color.hex)}"`)
    .join(",\n");

  return `"background-color": "${lower(terminal(p).background.hex)}",
"foreground-color": "${lower(terminal(p).foreground.hex)}",
"cursor-color":     "${lower(terminal(p).cursor.hex)}",
"color-palette-overrides": [
${palette}
  ]
`;
};
