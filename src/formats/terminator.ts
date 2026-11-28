import type { Palette } from "../palette.ts";
import { lower } from "../color.ts";
import { ansi16, terminal } from "../terminal.ts";

export const terminator = (p: Palette): string => {
  const palette = ansi16(p)
    .map((color) => lower(color.hex))
    .join(":");

  return `[global_config]
  title_transmit_fg_color = "${lower(terminal(p).foreground.hex)}"
  title_transmit_bg_color = "${lower(terminal(p).background.hex)}"
  title_inactive_fg_color = "${lower(terminal(p).foreground.hex)}"
  title_inactive_bg_color = "${lower(p.bright_black.hex)}"
[profiles]
  [[default]]
    foreground_color = "${lower(terminal(p).foreground.hex)}"
    background_color = "${lower(terminal(p).background.hex)}"
    cursor_color = "${lower(terminal(p).cursor.hex)}"
    cursor_color_fg = False
    palette = "${palette}"
[layouts]
  [[default]]
    [[[window0]]]
      type = Window
      parent = ""
    [[[child1]]]
      type = Terminal
      parent = window0
[plugins]
`;
};
