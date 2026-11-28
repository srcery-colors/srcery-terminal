import type { Palette } from "../palette.ts";
import { lower } from "../color.ts";
import { ansi, ansiBright, ansiNames, terminal } from "../terminal.ts";

export const termux = (p: Palette): string => {
  const normal = ansi(p);
  const bright = ansiBright(p);
  const palette = ansiNames
    .map((name, index) => {
      const label = name[0].toUpperCase() + name.slice(1);
      return `# ${label}\ncolor${index}=${lower(normal[index].hex)}\ncolor${index + 8}=${lower(bright[index].hex)}`;
    })
    .join("\n");

  return `# https://github.com/srcery-colors/srcery-terminal/
# Special
foreground=${lower(terminal(p).foreground.hex)}
background=${lower(terminal(p).background.hex)}
cursor=${lower(terminal(p).cursor.hex)}
${palette}
`;
};
