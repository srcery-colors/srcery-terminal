import type { Palette } from "../palette.ts";
import { doubleBytes } from "../color.ts";
import { ansi16, terminal } from "../terminal.ts";

export const xfce = (p: Palette): string => {
  const palette = ansi16(p)
    .map((color) => doubleBytes(color.hex))
    .join(";");

  return `[Scheme]
Name=srcery
ColorCursor=${doubleBytes(terminal(p).cursor.hex)}
ColorCursorUseDefault=FALSE
ColorForeground=${doubleBytes(terminal(p).foreground.hex)}
ColorBackground=${doubleBytes(terminal(p).background.hex)}
ColorPalette=${palette}
`;
};
