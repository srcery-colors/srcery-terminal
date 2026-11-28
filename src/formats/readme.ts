import type { Palette } from "../palette.ts";
import type { FormatInfo } from "./types.ts";

const BT = "`";

export const readme = (
  p: Palette,
  formats: readonly FormatInfo[],
): string => {
  const configRows = formats
    .map(
      (format) =>
        `| ${format.label} | [${format.output}](./${format.output}) |`,
    )
    .join("\n");
  const paletteRows = Object.entries(p)
    .map(
      ([name, color]) =>
        `| ![${name}](https://raw.githubusercontent.com/srcery-colors/srcery-assets/master/swatch/${name}_24.jpg) | ${name}  | ${color.index} | ${color.hex} | ${color.rgb.join(", ")} | ${color.hsl.join(", ")} |`,
    )
    .join("\n");

  return `<p align="center">
  <img src="https://raw.githubusercontent.com/srcery-colors/srcery-assets/master/logo/logo.svg">
</p>

<h2 align="center">Terminal configurations</h2>

<p align="center">
Pregenerated configurations for the Srcery color scheme.<br>
Pick your terminal below and copy the file into place. No build step required.
</p>

## Getting started

Choose your terminal from the list below and copy the linked configuration to
the location it reads. See your terminal's documentation for the exact path;
most pick up the file after a restart or config reload.

## Supported terminals

| Terminal | Configuration |
| --- | --- |
${configRows}

## Palette

All configurations use the
[Srcery palette](https://github.com/srcery-colors/srcery-palette):

| IMG  | NAME | INDEX | HEX | RGB  | HSL |
|------|------|-------|-----|------|-----|
${paletteRows}

## Contributing

The configurations are generated from TypeScript renderers. See
[CONTRIBUTING.md](./CONTRIBUTING.md) for the development workflow.

## License

Released under the [MIT License](./LICENSE).
`;
};
