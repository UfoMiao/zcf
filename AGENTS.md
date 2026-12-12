# AGENTS.md

ZCF v5 turns one config into each AI coding tool's native settings. It is not a gateway.

- Prefer a tool's own commands over editing its files. Edit user config key by key.
- Never print secrets.
- Before finishing, run `pnpm lint`, `pnpm typecheck`, `pnpm test:run`, and `pnpm build && pnpm bench`.

Ask before pushing to `main`, merging, publishing, tagging, adding a runtime dependency, deleting tracked files the task did not mention, or removing `"private": true`.
