import type { Palette, PaletteColor } from "../palette.ts";
import { lower } from "../color.ts";
import { ansi, ansiBright, ansiNames, terminal } from "../terminal.ts";

const line = (label: string, color: PaletteColor): string =>
  `${label.padEnd(15)}${lower(color.hex)}`;

export const xresources = (p: Palette): string => {
  const normal = ansi(p);
  const bright = ansiBright(p);
  const palette = ansiNames
    .map(
      (name, index) =>
        `! ${name}\n${line(`*color${index}:`, normal[index])}\n${line(`*color${index + 8}:`, bright[index])}`,
    )
    .join("\n\n");

  return `! special
${line("*foreground:", terminal(p).foreground)}
${line("*background:", terminal(p).background)}
${line("*cursorColor:", terminal(p).cursor)}

${palette}
`;
};
