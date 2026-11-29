import type { Palette } from "../palette.ts";
import { ansi, ansiBright, terminal } from "../terminal.ts";

const names = ["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"];

export const mintty = (p: Palette): string => {
  const normal = ansi(p);
  const bright = ansiBright(p);
  const palette = names
    .map(
      (name, index) =>
        `${name}=${normal[index].rgb.join(",")}\nBold${name}=${bright[index].rgb.join(",")}`,
    )
    .join("\n");

  return `BackgroundColour=${terminal(p).background.rgb.join(",")}
ForegroundColour=${terminal(p).foreground.rgb.join(",")}
CursorColour=${terminal(p).cursor.rgb.join(",")}
${palette}
`;
};
