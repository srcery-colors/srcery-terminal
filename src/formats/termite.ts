import type { Palette, PaletteColor } from "../palette.ts";
import { lower } from "../color.ts";
import { ansi, ansiBright, ansiNames, terminal } from "../terminal.ts";

export const termite = (p: Palette): string => {
  const normal = ansi(p);
  const bright = ansiBright(p);
  const line = (index: number, color: PaletteColor) =>
    `${`color${index}`.padEnd(8)}= ${lower(color.hex)}`;
  const palette = ansiNames
    .map(
      (name, index) =>
        `# ${name}\n${line(index, normal[index])}\n${line(index + 8, bright[index])}`,
    )
    .join("\n\n");

  return `[colors]

# special
foreground        = ${lower(terminal(p).foreground.hex)}
foreground_bold   = ${lower(terminal(p).foreground.hex)}
background        = ${lower(terminal(p).background.hex)}
cursor            = ${lower(terminal(p).cursor.hex)}
cursor_foreground = ${lower(terminal(p).background.hex)}

${palette}
`;
};
