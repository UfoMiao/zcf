import { fileURLToPath } from 'node:url'

import { defineConfig } from 'vitest/config'

// Tests see this file as the home folder. Nothing can be created under a file, on any OS or
// as root, so a test that forgets to pass its own temp `home` fails instead of writing to yours.
const noHome = fileURLToPath(import.meta.url)

export default defineConfig({
  test: {
    environment: 'node',
    env: {
      HOME: noHome,
      USERPROFILE: noHome,
      // The folders tools can be moved to, which adapters read before falling back to home.
      CLAUDE_CONFIG_DIR: noHome,
      CODEX_HOME: noHome,
      DSH_HOME: noHome,
      LOCALAPPDATA: noHome,
      PI_CODING_AGENT_DIR: noHome,
      XDG_CONFIG_HOME: noHome,
    },
    include: ['packages/*/test/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      include: ['packages/*/src/**/*.{ts,tsx}'],
      // Process entry only branches between the fast `--version` path and the lazy main module.
      // The web UI runs in a browser; `pnpm build` and typecheck cover it in CI, and it is
      // checked by hand in a real browser against `zcf ui`.
      exclude: ['packages/cli/src/cli.ts', 'packages/web/**'],
      thresholds: {
        branches: 80,
        functions: 80,
        lines: 80,
        statements: 80,
      },
    },
  },
})
