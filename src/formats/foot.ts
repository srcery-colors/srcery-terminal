import type { Palette } from "../palette.ts";
import { stripHash } from "../color.ts";
import { ansi, ansiBright, terminal } from "../terminal.ts";

export const foot = (p: Palette): string => {
  const regular = ansi(p)
    .map((color, index) => `regular${index}=${stripHash(color.hex)}`)
    .join("\n");
  const bright = ansiBright(p)
    .map((color, index) => `bright${index}=${stripHash(color.hex)}`)
    .join("\n");

  return `# https://github.com/srcery-colors/srcery-terminal/
# Special

[cursor]
color=${stripHash(terminal(p).background.hex)} ${stripHash(terminal(p).cursor.hex)}

[colors]
foreground=${stripHash(terminal(p).foreground.hex)}
background=${stripHash(terminal(p).background.hex)}

${regular}

${bright}
`;
};
