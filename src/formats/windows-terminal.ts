import type { Palette } from "../palette.ts";
import { ansi, ansiBright, terminal } from "../terminal.ts";

const normalNames = [
  "black",
  "red",
  "green",
  "yellow",
  "blue",
  "purple",
  "cyan",
  "white",
];

const brightNames = [
  "brightBlack",
  "brightRed",
  "brightGreen",
  "brightYellow",
  "brightBlue",
  "brightPurple",
  "brightCyan",
  "brightWhite",
];

export const windowsTerminal = (p: Palette): string => {
  const normal = ansi(p);
  const bright = ansiBright(p);
  const palette = [
    ...normalNames.map(
      (name, index) => `      "${name}": "${normal[index].hex}",`,
    ),
    ...brightNames.map(
      (name, index) => `      "${name}": "${bright[index].hex}",`,
    ),
    `      "foreground": "${terminal(p).foreground.hex}",`,
    `      "background": "${terminal(p).background.hex}",`,
    `      "cursorColor": "${terminal(p).cursor.hex}",`,
    `      "selectionBackground": "${terminal(p).selectionBackground.hex}"`,
  ].join("\n");

  return `{
  "profiles": {
    "defaults": {
      "colorScheme": "Srcery"
    }
  },
  "schemes": [
    {
      "name": "Srcery",
${palette}
    }
  ]
}
`;
};
