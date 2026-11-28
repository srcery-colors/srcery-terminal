import type { Palette } from "../palette.ts";
import { join } from "../color.ts";
import { ansi, ansiBright, terminal } from "../terminal.ts";

const names = ["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"];

export const mintty = (p: Palette): string => {
  const normal = ansi(p);
  const bright = ansiBright(p);
  const palette = names
    .map(
      (name, index) =>
        `${name}=${join(normal[index].rgb)}\nBold${name}=${join(bright[index].rgb)}`,
    )
    .join("\n");

  return `BackgroundColour=${join(terminal(p).background.rgb)}
ForegroundColour=${join(terminal(p).foreground.rgb)}
CursorColour=${join(terminal(p).cursor.rgb)}
${palette}
`;
};
