import type { Palette } from "../palette.ts";
import { lower } from "../color.ts";
import { ansi, ansiBright, ansiNames, terminal } from "../terminal.ts";

export const alacritty = (p: Palette): string => {
  const normal = ansi(p);
  const bright = ansiBright(p);
  const normalLines = ansiNames
    .map((name, i) => `${name} = "${lower(normal[i].hex)}"`)
    .join("\n");
  const brightLines = ansiNames
    .map((name, i) => `${name} = "${lower(bright[i].hex)}"`)
    .join("\n");

  return `# https://github.com/srcery-colors/srcery-terminal/

[colors.primary]
background = "${lower(terminal(p).background.hex)}"
foreground = "${lower(terminal(p).foreground.hex)}"

[colors.cursor]
text = "CellBackground"
cursor = "${lower(terminal(p).cursor.hex)}"

[colors.normal]
${normalLines}

[colors.bright]
${brightLines}
`;
};
