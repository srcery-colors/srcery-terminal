import type { Palette } from "../palette.ts";
import { ansi, ansiBright, terminal } from "../terminal.ts";

export const konsole = (p: Palette): string => {
  const normal = ansi(p);
  const bright = ansiBright(p);
  const palette = normal
    .map(
      (color, index) =>
        `[Color${index}]\nColor=${color.rgb.join(",")}\n\n[Color${index}Intense]\nColor=${bright[index].rgb.join(",")}`,
    )
    .join("\n\n");

  return `# --- special colors ---

[Background]
Color=${terminal(p).background.rgb.join(",")}

[BackgroundIntense]
Color=${terminal(p).background.rgb.join(",")}

[Foreground]
Color=${terminal(p).foreground.rgb.join(",")}

[ForegroundIntense]
Color=${terminal(p).foreground.rgb.join(",")}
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
