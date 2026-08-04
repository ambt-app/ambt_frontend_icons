# AGENTS.md

## Cursor Cloud specific instructions

Part of the AMBT frontend (`@ambt-app/icons`; see `README.md`). Standard commands
(`dev`, `build`, `test`, `lint`, `typecheck`, `storybook`, `storybook:vue`) are in
`package.json`. Only the non-obvious cloud caveats are below.

- Install with `pnpm install --ignore-scripts`. The `prepare` step runs
  `lefthook install`, which fails in this VM because Cursor's agent-hooks own
  `core.hooksPath`; git hooks are intentionally not installed.
- Setup writes `verifyDepsBeforeRun: false` to `~/.config/pnpm/config.yaml` so
  `pnpm run` scripts don't trigger pnpm 11's failing implicit pre-run install.
- `pnpm build` runs `prebuild` (codegen into `src/react/icons` + `src/vue/icons`)
  then rslib + `vue-tsc` dts, and emits `dist/{react,vue}/`. The `host` app links
  against `dist/react`, so build here before running host `dev` / `typecheck`.
- `pnpm storybook` serves the React gallery at http://localhost:6006/;
  `pnpm storybook:vue` — Vue at http://localhost:6007/.
- Public imports are `@ambt-app/icons/react` and `@ambt-app/icons/vue` only —
  there is no package root export.
