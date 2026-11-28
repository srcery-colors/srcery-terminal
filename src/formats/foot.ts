import type { Palette } from "../palette.ts";
import { sub } from "../color.ts";
import { ansi, ansiBright, terminal } from "../terminal.ts";

export const foot = (p: Palette): string => {
  const regular = ansi(p)
    .map((color, index) => `regular${index}=${sub(color.hex)}`)
    .join("\n");
  const bright = ansiBright(p)
    .map((color, index) => `bright${index}=${sub(color.hex)}`)
    .join("\n");

  return `# https://github.com/srcery-colors/srcery-terminal/
# Special

[cursor]
color=${sub(terminal(p).background.hex)} ${sub(terminal(p).cursor.hex)}

[colors]
foreground=${sub(terminal(p).foreground.hex)}
background=${sub(terminal(p).background.hex)}

${regular}

${bright}
`;
};
