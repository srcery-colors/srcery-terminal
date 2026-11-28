import type { Palette } from "../palette.ts";
import { join } from "../color.ts";
import { ansi, ansiBright, terminal } from "../terminal.ts";

export const konsole = (p: Palette): string => {
  const normal = ansi(p);
  const bright = ansiBright(p);
  const palette = normal
    .map(
      (color, index) =>
        `[Color${index}]\nColor=${join(color.rgb)}\n\n[Color${index}Intense]\nColor=${join(bright[index].rgb)}`,
    )
    .join("\n\n");

  return `# --- special colors ---

[Background]
Color=${join(terminal(p).background.rgb)}

[BackgroundIntense]
Color=${join(terminal(p).background.rgb)}

[Foreground]
Color=${join(terminal(p).foreground.rgb)}

[ForegroundIntense]
Color=${join(terminal(p).foreground.rgb)}
Bold=true

# --- standard colors ---

${palette}

# --- general options ---

[General]
Description=srcery
Opacity=1
Wallpaper=
`;
};
