# Contributing

## How generation works

- `src/formats/<name>.ts` renders one terminal configuration.
- `src/formats/index.ts` maps format names to renderers and output paths.
- `src/palette.ts` types the upstream
  `@srcery-colors/srcery-palette` package.
- `src/terminal.ts` holds shared ANSI arrays and semantic terminal colors.
- `bin/builder.ts` writes the generated files.

The terminal configs and `README.md` are generated. The source of truth is
`src/` plus `bin/builder.ts`; never edit the generated files by hand.

## Requirements

[Node.js 26](https://nodejs.org/en/) and [pnpm 12](https://pnpm.io/) are required.

## Commands

| Command | Description |
| --- | --- |
| `pnpm generate` | Regenerate every config and document |
| `pnpm generate <format>` | Regenerate one config |
| `pnpm formats` | List format names and output paths |
| `pnpm check` | Verify committed output is current |
| `pnpm verify` | Typecheck, lint, test, and check generated output |

## Editing a configuration

1. Edit the renderer in `src/formats/`.
2. Run `pnpm generate <format>`.
3. Run `pnpm verify`.
4. Commit the renderer and the regenerated config together.

## Adding a terminal

1. Add `src/formats/<name>.ts` exporting a renderer:

   ```ts
   export const example = (p: Palette): string => `...`;
   ```

2. Register it in `src/formats/index.ts` with a display label and its output
   path.
3. Run `pnpm generate`.
4. Commit the renderer, registry entry, and generated config.

## Palette

Colors come from the upstream `@srcery-colors/srcery-palette` package.
Use the typed `Palette` keys (`p.black.hex`, `p.red.rgb`,
etc.) instead of hardcoding values. Palette updates are handled by Renovate and
regenerate the configs.

## CI

CI runs lint, typecheck, tests, and regenerates the configs. It fails if the
committed generated files do not match the renderers, so run
`pnpm verify` and commit generated output before pushing.
