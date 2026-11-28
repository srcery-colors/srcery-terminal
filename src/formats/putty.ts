import type { Palette } from "../palette.ts";
import { join } from "../color.ts";
import { ansi, ansiBright, terminal } from "../terminal.ts";

export const putty = (p: Palette): string => {
  const normal = ansi(p);
  const bright = ansiBright(p);
  const palette = normal
    .map(
      (color, index) =>
        `"Colour${6 + index * 2}"="${join(color.rgb)}"\n"Colour${7 + index * 2}"="${join(bright[index].rgb)}"`,
    )
    .join("\n");

  return String.raw`Windows Registry Editor Version 5.00

[HKEY_CURRENT_USER\Software\SimonTatham\PuTTY\Sessions\Default%20Settings]
"Colour0"="${join(terminal(p).foreground.rgb)}"
"Colour1"="${join(terminal(p).foreground.rgb)}"
"Colour2"="${join(terminal(p).background.rgb)}"
"Colour3"="${join(terminal(p).background.rgb)}"
"Colour4"="${join(terminal(p).background.rgb)}"
"Colour5"="${join(p.yellow.rgb)}"
${palette}
`;
};
