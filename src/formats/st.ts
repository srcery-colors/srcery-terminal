import type { Palette } from "../palette.ts";
import { lower } from "../color.ts";
import { ansi, ansiBright, terminal } from "../terminal.ts";

export const st = (p: Palette): string => {
  const normal = ansi(p)
    .map((color) => `\t"${lower(color.hex)}",`)
    .join("\n");
  const bright = ansiBright(p)
    .map((color) => `\t"${lower(color.hex)}",`)
    .join("\n");

  return `/* Terminal colors (16 first used in escape sequence) */
static const char *colorname[] = {
\t/* 8 normal colors */
${normal}

\t/* 8 bright colors */
${bright}

\t[255] = 0,

\t/* more colors can be added after 255 to use with DefaultXX */
\t"${lower(terminal(p).foreground.hex)}", /* foreground */
\t"${lower(terminal(p).background.hex)}", /* background */
\t"${lower(terminal(p).cursor.hex)}", /* cursor */
};

/*
 * Default colors (colorname index)
 * foreground, background, cursor, reverse cursor
 */
unsigned int defaultfg = 256;
unsigned int defaultbg = 257;
unsigned int defaultcs = 258;
static unsigned int defaultrcs = 257;
`;
};
