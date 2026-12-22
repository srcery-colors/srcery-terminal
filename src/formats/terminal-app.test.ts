import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import test from "node:test";
import { palette } from "../palette.ts";
import { encodeTerminalColor, terminalApp } from "./terminal-app.ts";

const deviceRgbAnsiBlack = [
  "YnBsaXN0MDDUAQIDBAUGFRZYJHZlcnNpb25YJG9iamVjdHNZJGFyY2hpdmVyVCR0b3AS",
  "AAGGoKMHCA9VJG51bGzTCQoLDA0OVU5TUkdCXE5TQ29sb3JTcGFjZVYkY2xhc3NPECcw",
  "LjEwOTgwMzkyMTYgMC4xMDU4ODIzNTI5IDAuMDk4MDM5MjE1NwAQAoAC0hAREhNaJGNs",
  "YXNzbmFtZVgkY2xhc3Nlc1dOU0NvbG9yohIUWE5TT2JqZWN0XxAPTlNLZXllZEFyY2hp",
  "dmVy0RcYVHJvb3SAAQgRGiMtMjc7QUhOW2KMjpCVoKmxtL3P0tcAAAAAAAABAQAAAAAA",
  "AAAZAAAAAAAAAAAAAAAAAAAA2Q==",
].join("\n\t");

test("encodeTerminalColor uses the device RGB color space", () => {
  assert.equal(encodeTerminalColor([28, 27, 25]), deviceRgbAnsiBlack);
});

test("encodeTerminalColor pads components to ten decimals", () => {
  const decoded = Buffer.from(
    encodeTerminalColor([255, 0, 128]).split("\n\t").join(""),
    "base64",
  ).toString("latin1");
  assert.ok(decoded.includes("1.0000000000 0.0000000000 0.5019607843\0"));
});

test("terminalApp uses the shared terminal colors", () => {
  const output = terminalApp(palette);
  assert.ok(output.includes("<key>name</key>\n\t<string>srcery</string>"));
  assert.ok(output.includes("<key>TextColor</key>"));
  assert.ok(output.includes("<key>TextBoldColor</key>"));
});

test("terminalApp uses a selection color that contrasts with text", () => {
  const output = terminalApp(palette);
  const dataBlock = (key: string, rgb: readonly number[]) =>
    `<key>${key}</key>\n\t<data>\n\t${encodeTerminalColor(rgb)}\n\t</data>`;
  assert.ok(output.includes(dataBlock("SelectionColor", palette.blue.rgb)));
  assert.ok(
    !output.includes(dataBlock("SelectionColor", palette.bright_white.rgb)),
  );
});
