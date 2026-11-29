import type { Palette } from "../palette.ts";
import { ansi16, terminal } from "../terminal.ts";

export const lxterminal = (p: Palette): string => {
  const palette = ansi16(p)
    .map(
      (color, index) => `palette_color_${index}=rgb(${color.rgb.join(",")})`,
    )
    .join("\n");

  return `[general]
bgcolor=rgb(${terminal(p).background.rgb.join(",")})
color_preset=Srcery
fgcolor=rgb(${terminal(p).foreground.rgb.join(",")})
${palette}
`;
};
