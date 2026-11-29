import type { Palette } from "../palette.ts";
import { stripHash } from "../color.ts";
import { ansi16 } from "../terminal.ts";

export const linux = (p: Palette): string => {
  const palette = ansi16(p)
    .map(
      (color, index) =>
        `  \\e]P${index.toString(16).toUpperCase()}${stripHash(color.hex)}`,
    )
    .join("\n");

  return `#!/bin/sh
if [ "$TERM" = "linux" ]; then
  /bin/echo -e "
${palette}
  "
  # get rid of artifacts
  clear
fi
`;
};
