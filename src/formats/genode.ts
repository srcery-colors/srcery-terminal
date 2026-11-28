import type { Palette } from "../palette.ts";
import { ansi16 } from "../terminal.ts";

export const genode = (p: Palette): string => {
  const colors = ansi16(p)
    .map(
      (color, index) =>
        `  <color index="0x${index.toString(16)}" bg="${color.hex}"/>`,
    )
    .join("\n");

  return `<config initial_columns="120" initial_rows="36">
  <!-- srcery color scheme -->
${colors}
  <vfs> <dir name="fonts"> <fs label="fonts"/> </dir> </vfs>
</config>
`;
};
