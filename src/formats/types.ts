import type { Palette } from "../palette.ts";

export interface FormatInfo {
  name: string;
  label: string;
  output: string;
}

export interface Format {
  label: string;
  output: string;
  render: (p: Palette, formats: readonly FormatInfo[]) => string;
}
