import type { Palette } from "../palette.ts";
import { lower } from "../color.ts";
import { ansi16, terminal } from "../terminal.ts";

export const ghostty = (p: Palette): string => {
  const palette = ansi16(p)
    .map((color, index) => `palette = ${index}=${lower(color.hex)}`)
    .join("\n");

  return `# https://github.com/srcery-colors/srcery-terminal/
cursor-color = ${lower(terminal(p).cursor.hex)}
foreground = ${lower(terminal(p).foreground.hex)}
background = ${lower(terminal(p).background.hex)}
selection-foreground = ${lower(terminal(p).selectionForeground.hex)}
selection-background = ${lower(terminal(p).selectionBackground.hex)}

${palette}
`;
};
