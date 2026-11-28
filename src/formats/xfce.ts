import type { Palette } from "../palette.ts";
import { double } from "../color.ts";
import { ansi16, terminal } from "../terminal.ts";

export const xfce = (p: Palette): string => {
  const palette = ansi16(p)
    .map((color) => double(color.hex))
    .join(";");

  return `[Scheme]
Name=srcery
ColorCursor=${double(terminal(p).cursor.hex)}
ColorCursorUseDefault=FALSE
ColorForeground=${double(terminal(p).foreground.hex)}
ColorBackground=${double(terminal(p).background.hex)}
ColorPalette=${palette}
`;
};
