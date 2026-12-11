import { readFile } from 'node:fs/promises'

import { describe, expect, it } from 'vitest'
import { parseAst } from 'vitest/node'

describe('cli.ts', () => {
  // A static import loads before `--version` can answer, along with everything it pulls in
  // (Ink, React and the TOML parser, through core or the TUI). `import()` waits until needed.
  it('statically imports nothing but Node built-ins', async () => {
    const source = await readFile(new URL('../src/cli.ts', import.meta.url), 'utf8')
    const imported = parseAst(source, { lang: 'ts' }).body.flatMap(node =>
      'source' in node && node.source ? [node.source.value] : [],
    )
    expect(imported.filter(name => !name.startsWith('node:'))).toEqual([])
    expect(imported).toContain('node:process')
  })
})
