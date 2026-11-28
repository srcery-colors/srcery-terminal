import type { Palette, PaletteColor } from "./palette.ts";

export const ansiNames = [
  "black",
  "red",
  "green",
  "yellow",
  "blue",
  "magenta",
  "cyan",
  "white",
] as const;

export const ansiBrightNames = [
  "bright_black",
  "bright_red",
  "bright_green",
  "bright_yellow",
  "bright_blue",
  "bright_magenta",
  "bright_cyan",
  "bright_white",
] as const;

export const ansi16Names = [...ansiNames, ...ansiBrightNames] as const;

export function ansi(p: Palette): readonly PaletteColor[] {
  return ansiNames.map((name) => p[name]);
}

export function ansiBright(p: Palette): readonly PaletteColor[] {
  return ansiBrightNames.map((name) => p[name]);
}

export function ansi16(p: Palette): readonly PaletteColor[] {
  return [...ansi(p), ...ansiBright(p)];
}

export function terminal(p: Palette) {
  return {
    foreground: p.bright_white,
    background: p.black,
    cursor: p.bright_yellow,
    selectionBackground: p.bright_white,
    selectionForeground: p.black,
  } as const;
}
