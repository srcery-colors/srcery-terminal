import { Buffer } from "node:buffer";
import type { Palette, PaletteColor } from "../palette.ts";
import { ansi16, terminal } from "../terminal.ts";

// Terminal.app profiles store colors as `NSColor` objects archived with
// `NSKeyedArchiver` and encoded as base64 inside a plist `<data>` element.
//
// The archive wraps an `NSRGB` string of the form
// `"<red> <green> <blue>\0"`. Formatting each component with ten decimals
// makes the string exactly 38 characters, plus the trailing NUL, which is
// 39 bytes. The archive template below hardcodes that length, so changing the
// precision would require regenerating the template.
const archivePrefix = Buffer.from(
  "62706c6973743030d40102030405061516582476657273696f6e58246f626a65637473592461726368697665725424746f7012000186a0a307080f55246e756c6cd3090a0b0c0d0e554e535247425c4e53436f6c6f7253706163655624636c6173734f1027",
  "hex",
);

// NSColorSpace is encoded in the suffix as 2 (NSDeviceRGBColorSpace). Modern
// macOS treats device RGB as sRGB, so Terminal.app displays the components
// without applying a Generic RGB (calibrated RGB) color correction. A value of
// 1 (calibrated RGB) causes the subtle color shift seen in Digital Color Meter.
const archiveSuffix = Buffer.from(
  "0010028002d2101112135a24636c6173736e616d655824636c6173736573574e53436f6c6f72a21214584e534f626a6563745f100f4e534b657965644172636869766572d1171854726f6f74800108111a232d32373b41484e5b628c8e9095a0a9b1b4bdcfd2d700000000000001010000000000000019000000000000000000000000000000d9",
  "hex",
);

export function encodeTerminalColor(rgb: readonly number[]): string {
  const srgb = rgb.map((n) => (n / 255).toFixed(10)).join(" ");
  const encoded = Buffer.concat([
    archivePrefix,
    Buffer.from(srgb, "ascii"),
    archiveSuffix,
  ]).toString("base64");
  const lines = encoded.match(/.{1,68}/g);
  return lines ? lines.join("\n\t") : encoded;
}

function colorBlock(key: string, rgb: readonly number[]): string {
  return `\t<key>${key}</key>
\t<data>
\t${encodeTerminalColor(rgb)}
\t</data>`;
}

// Keys are ordered the same way Terminal.app exports profiles.
const ansiKeys: ReadonlyArray<readonly [string, number]> = [
  ["ANSIBlackColor", 0],
  ["ANSIBlueColor", 4],
  ["ANSIBrightBlackColor", 8],
  ["ANSIBrightBlueColor", 12],
  ["ANSIBrightCyanColor", 14],
  ["ANSIBrightGreenColor", 10],
  ["ANSIBrightMagentaColor", 13],
  ["ANSIBrightRedColor", 9],
  ["ANSIBrightWhiteColor", 15],
  ["ANSIBrightYellowColor", 11],
  ["ANSICyanColor", 6],
  ["ANSIGreenColor", 2],
  ["ANSIMagentaColor", 5],
  ["ANSIRedColor", 1],
  ["ANSIWhiteColor", 7],
  ["ANSIYellowColor", 3],
];

export const terminalApp = (p: Palette): string => {
  const colors = ansi16(p);
  const t = terminal(p);
  const special: Array<[string, PaletteColor]> = [
    ["BackgroundColor", t.background],
    ["CursorColor", t.cursor],
    // Terminal.app has no selection foreground color and draws selected text
    // using the cell's foreground color. Use a mid-luminance palette color so
    // selected text stays readable instead of matching t.foreground.
    ["SelectionColor", p.blue],
    ["TextBoldColor", t.foreground],
    ["TextColor", t.foreground],
  ];
  const blocks = [
    ...ansiKeys.map(([key, index]) => colorBlock(key, colors[index].rgb)),
    ...special.map(([key, color]) => colorBlock(key, color.rgb)),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
${blocks.join("\n")}
\t<key>name</key>
\t<string>srcery</string>
\t<key>type</key>
\t<string>Window Settings</string>
</dict>
</plist>
`;
};
