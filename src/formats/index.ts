import { alacritty } from "./alacritty.ts";
import { blink } from "./blink.ts";
import { chromeSecureShell } from "./chrome-secure-shell.ts";
import { foot } from "./foot.ts";
import { genode } from "./genode.ts";
import { ghostty } from "./ghostty.ts";
import { gnome } from "./gnome.ts";
import { guake } from "./guake.ts";
import { iterm } from "./iterm.ts";
import { kitty } from "./kitty.ts";
import { konsole } from "./konsole.ts";
import { linux } from "./linux.ts";
import { lxterminal } from "./lxterminal.ts";
import { mintty } from "./mintty.ts";
import { pantheon } from "./pantheon.ts";
import { putty } from "./putty.ts";
import { readme } from "./readme.ts";
import { st } from "./st.ts";
import { terminalApp } from "./terminal-app.ts";
import { terminator } from "./terminator.ts";
import { termite } from "./termite.ts";
import { termux } from "./termux.ts";
import { tilix } from "./tilix.ts";
import type { Format } from "./types.ts";
import { windowsTerminal } from "./windows-terminal.ts";
import { xfce } from "./xfce.ts";
import { xresources } from "./xresources.ts";

export const formats = {
  alacritty: {
    label: "Alacritty",
    output: "alacritty/srcery_alacritty.toml",
    render: alacritty,
  },
  blink: {
    label: "Blink Shell",
    output: "blink/srcery_blink.js",
    render: blink,
  },
  chromeshell: {
    label: "Chrome Secure Shell",
    output: "chrome_secure_shell/srcery_chrome_secure_shell.prefs.js",
    render: chromeSecureShell,
  },
  foot: {
    label: "foot",
    output: "foot/foot.ini",
    render: foot,
  },
  genode: {
    label: "Genode Terminal",
    output: "genode-terminal/srcery_genode-terminal.config",
    render: genode,
  },
  ghostty: {
    label: "Ghostty",
    output: "ghostty/srcery",
    render: ghostty,
  },
  gnome: {
    label: "GNOME Terminal",
    output: "gnome-terminal/srcery_gnome-terminal.sh",
    render: gnome,
  },
  guake: {
    label: "Guake",
    output: "guake/srcery_guake.sh",
    render: guake,
  },
  iterm: {
    label: "iTerm2",
    output: "iterm/srcery_iterm.itermcolors",
    render: iterm,
  },
  kitty: {
    label: "Kitty",
    output: "kitty/srcery_kitty.conf",
    render: kitty,
  },
  konsole: {
    label: "Konsole",
    output: "konsole/srcery_konsole.colorscheme",
    render: konsole,
  },
  linux: {
    label: "Linux virtual console",
    output: "linux_vc/srcery_linux_vc.sh",
    render: linux,
  },
  lxterminal: {
    label: "LXTerminal",
    output: "lxterminal/srcery_lxterminal.conf",
    render: lxterminal,
  },
  mintty: {
    label: "Mintty",
    output: "mintty/srcery_mintty.conf",
    render: mintty,
  },
  pantheon: {
    label: "Pantheon Terminal",
    output: "pantheon-terminal/srcery_pantheon-terminal.sh",
    render: pantheon,
  },
  putty: {
    label: "PuTTY",
    output: "putty/srcery_putty.reg",
    render: putty,
  },
  st: {
    label: "st",
    output: "st/srcery_st.h",
    render: st,
  },
  terminalapp: {
    label: "Terminal.app",
    output: "terminal_app/srcery_terminal_app.terminal",
    render: terminalApp,
  },
  terminator: {
    label: "Terminator",
    output: "terminator/srcery_terminator.config",
    render: terminator,
  },
  termite: {
    label: "Termite",
    output: "termite/srcery_termite.ini",
    render: termite,
  },
  termux: {
    label: "Termux",
    output: "termux/srcery_colors.properties",
    render: termux,
  },
  tilix: {
    label: "Tilix",
    output: "tilix/srcery_tilix.json",
    render: tilix,
  },
  windowsterminal: {
    label: "Windows Terminal",
    output: "windows_terminal/srcery_settings.json",
    render: windowsTerminal,
  },
  xfce: {
    label: "Xfce Terminal",
    output: "xfce4/srcery_xfce4.theme",
    render: xfce,
  },
  xresources: {
    label: "Xresources",
    output: "xresources/srcery.xresources",
    render: xresources,
  },
  md: {
    label: "README",
    output: "README.md",
    render: readme,
  },
} satisfies Record<string, Format>;

export type FormatName = keyof typeof formats;

export function isFormatName(name: string): name is FormatName {
  return Object.hasOwn(formats, name);
}
