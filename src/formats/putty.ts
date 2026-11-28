import type { Palette } from "../palette.ts";
import { ansi, ansiBright, terminal } from "../terminal.ts";

export const putty = (p: Palette): string => {
  const normal = ansi(p);
  const bright = ansiBright(p);
  const palette = normal
    .map(
      (color, index) =>
        `"Colour${6 + index * 2}"="${color.rgb.join(",")}"\n"Colour${7 + index * 2}"="${bright[index].rgb.join(",")}"`,
    )
    .join("\n");

  return String.raw`Windows Registry Editor Version 5.00

[HKEY_CURRENT_USER\Software\SimonTatham\PuTTY\Sessions\Default%20Settings]
"Colour0"="${terminal(p).foreground.rgb.join(",")}"
"Colour1"="${terminal(p).foreground.rgb.join(",")}"
"Colour2"="${terminal(p).background.rgb.join(",")}"
"Colour3"="${terminal(p).background.rgb.join(",")}"
"Colour4"="${terminal(p).background.rgb.join(",")}"
"Colour5"="${p.yellow.rgb.join(",")}"
${palette}
`;
};
