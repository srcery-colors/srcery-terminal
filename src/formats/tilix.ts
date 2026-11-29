import type { Palette } from "../palette.ts";
import { ansi16, terminal } from "../terminal.ts";

export const tilix = (p: Palette): string => {
  const palette = ansi16(p)
    .map((color) => `    "${color.hex}"`)
    .join(",\n");

  return `{
  "background-color": "${terminal(p).background.hex}",
  "badge-color": "${p.blue.hex}",
  "bold-color": "#FFFFFF",
  "comment": "Color scheme with clearly defined contrasting colors and a slightly earthy tone.",
  "cursor-background-color": "${terminal(p).cursor.hex}",
  "cursor-foreground-color": "${terminal(p).background.hex}",
  "foreground-color": "${terminal(p).foreground.hex}",
  "highlight-background-color": "#000000",
  "highlight-foreground-color": "#FFFFFF",
  "name": "srcery",
  "palette": [
${palette}
  ],
  "use-badge-color": false,
  "use-bold-color": false,
  "use-cursor-color": true,
  "use-highlight-color": false,
  "use-theme-colors": false
}
`;
};
