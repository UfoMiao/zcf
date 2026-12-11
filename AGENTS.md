# AGENTS.md

ZCF v5 turns one config into each AI coding tool's own native settings, and installs the tools that are missing. It is not a gateway or proxy. Priorities, in order: speed, development speed, user experience. Nothing has to stay compatible with v3 (tag `zcf@3.7.3`).

- Use a tool's own commands (`claude mcp add-json`, `npx skills add`) before editing its files. Edit user config key by key with `editJson`/`editToml`, never whole files.
- Read `docs/adr/002-v5-architecture.md` before changing the engine. Core returns message keys; front ends translate them.
- Print through `Renderer`, which masks secrets.
- CI runs Windows, macOS and Linux: think through `.cmd` shims and quoting.
- Load code that few commands need with `import()`. After changing dependencies or `cli.ts`, run `pnpm build && pnpm bench`.
- Test through public functions with the fakes in `packages/core/test/helpers.ts`, and the TUI through `App` with a fake `ZcfService`. For a bug, write the failing test first.
- Before pushing, run `pnpm lint`, `pnpm typecheck` and `pnpm test:run`. Say what you did not verify, such as Windows or a real install.
- Write code comments, commits and developer docs in English.

Ask before pushing to `main`, merging, publishing, tagging, breaking the config schema, adding a runtime dependency, deleting tracked files the task did not mention, or removing `"private": true` from a package (the release workflow publishes every public one).
