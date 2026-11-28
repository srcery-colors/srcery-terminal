import type { Palette, PaletteColor } from "../palette.ts";
import { avgRGB } from "../color.ts";
import { ansi16, terminal } from "../terminal.ts";

// iTerm2 exports dictionaries sorted by key name, which is why 10-15 come
// before 2-9. Keep that order so the generated file stays byte-identical.
const ansiOrder = [0, 1, 10, 11, 12, 13, 14, 15, 2, 3, 4, 5, 6, 7, 8, 9] as const;

function colorDict(key: string, color: PaletteColor): string {
  return `\t<key>${key}</key>
\t<dict>
\t\t<key>Color Space</key>
\t\t<string>sRGB</string>
\t\t<key>Blue Component</key>
\t\t<real>${avgRGB(color.rgb[2])}</real>
\t\t<key>Green Component</key>
\t\t<real>${avgRGB(color.rgb[1])}</real>
\t\t<key>Red Component</key>
\t\t<real>${avgRGB(color.rgb[0])}</real>
\t</dict>`;
}

export const iterm = (p: Palette): string => {
  const colors = ansi16(p);
  const t = terminal(p);
  const special: Array<[string, PaletteColor]> = [
    ["Background Color", t.background],
    ["Bold Color", t.foreground],
    ["Cursor Color", t.cursor],
    ["Cursor Text Color", t.background],
    ["Foreground Color", t.foreground],
    ["Selected Text Color", t.background],
    ["Selection Color", t.selectionBackground],
  ];
  const blocks = [
    ...ansiOrder.map((index) => colorDict(`Ansi ${index} Color`, colors[index])),
    ...special.map(([key, color]) => colorDict(key, color)),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
${blocks.join("\n")}
</dict>
</plist>
`;
};
