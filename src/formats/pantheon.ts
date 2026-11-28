import type { Palette } from "../palette.ts";
import { lower } from "../color.ts";
import { ansi16, terminal } from "../terminal.ts";

export const pantheon = (p: Palette): string => {
  const palette = ansi16(p)
    .map((color) => lower(color.hex))
    .join(":");

  return `#!/usr/bin/env bash
dconf load /org/pantheon/terminal/settings/ <<COLORS
[/]
name='srcery'
cursor-color='${lower(terminal(p).cursor.hex)}'
foreground='${lower(terminal(p).foreground.hex)}'
background='${lower(terminal(p).background.hex)}'
palette='${palette}'
COLORS
`;
};
