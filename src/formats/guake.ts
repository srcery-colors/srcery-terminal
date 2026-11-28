import type { Palette } from "../palette.ts";
import { double } from "../color.ts";
import { ansi16, terminal } from "../terminal.ts";

export const guake = (p: Palette): string => {
  const palette = ansi16(p)
    .map((color) => double(color.hex))
    .join(":");

  return `#!/bin/bash

# Save this script into srcery_guake.sh, make this file executable and run it:
#
# $ chmod +x srcery_guake.sh
# $ ./srcery_guake.sh
#
# Alternatively copy lines below directly into your shell.

gconftool-2 -s -t string /apps/guake/style/background/color '${double(terminal(p).background.hex)}'
gconftool-2 -s -t string /apps/guake/style/font/color '${double(terminal(p).foreground.hex)}'
gconftool-2 -s -t string /apps/guake/style/font/palette '${palette}'
`;
};
