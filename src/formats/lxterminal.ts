import type { Palette } from "../palette.ts";
import { join } from "../color.ts";
import { ansi16, terminal } from "../terminal.ts";

export const lxterminal = (p: Palette): string => {
  const palette = ansi16(p)
    .map((color, index) => `palette_color_${index}=rgb(${join(color.rgb)})`)
    .join("\n");

  return `[general]
bgcolor=rgb(${join(terminal(p).background.rgb)})
color_preset=Srcery
fgcolor=rgb(${join(terminal(p).foreground.rgb)})
${palette}
`;
};
