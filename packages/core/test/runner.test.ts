import { once } from 'node:events'
import { writeFile } from 'node:fs/promises'
import process from 'node:process'
import { setImmediate } from 'node:timers/promises'

import { join } from 'pathe'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { processRunner, spawnDetached, spawnInTerminal, succeeded } from '../src/exec/runner'
import { tempDir } from './helpers'

describe('processRunner', () => {
  it('captures output and the exit code', async () => {
    const result = await processRunner.run(process.execPath, [
      '-e',
      'console.log("hi"); console.error("oops"); process.exit(3)',
    ])
    expect(result).toEqual({ exitCode: 3, stdout: 'hi\n', stderr: 'oops\n' })
    expect(succeeded(result)).toBe(false)
  })

  it('adds extra environment variables to the current ones', async () => {
    const result = await processRunner.run(
      process.execPath,
      ['-e', 'console.log(process.env.npm_config_registry, Boolean(process.env.PATH))'],
      { env: { npm_config_registry: 'https://registry.npmmirror.com' } },
    )
    expect(result.stdout).toBe('https://registry.npmmirror.com true\n')
  })

  it('reports a command that cannot start', async () => {
    const result = await processRunner.run('zcf-command-that-does-not-exist', [])
    expect(succeeded(result)).toBe(false)
    expect(result.exitCode).not.toBe(0)
  })
})

describe('spawnInTerminal', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  // Found by its bare name on PATH, as `npx` is: a .cmd file on Windows, which only starts through the shell.
  it('runs a command from PATH and reports its exit code', async () => {
    const windows = process.platform === 'win32'
    const dir = await tempDir()
    if (windows) await writeFile(join(dir, 'zcf-exit.cmd'), '@exit %1\r\n')
    else await writeFile(join(dir, 'zcf-exit'), '#!/bin/sh\nexit "$1"\n', { mode: 0o755 })
    const entry = windows ? `${dir.replaceAll('/', '\\')};` : `${dir}:`
    vi.stubEnv('PATH', `${entry}${process.env.PATH}`)

    const [code] = await once(spawnInTerminal('zcf-exit', ['7'], process.platform), 'close')
    expect(code).toBe(7)
  })
})

describe('spawnDetached', () => {
  it('ignores a command that cannot start', async () => {
    expect(() => spawnDetached('zcf-command-that-does-not-exist', [])).not.toThrow()
    // The failure arrives as an event on the next tick; unhandled, it would crash the process here.
    await setImmediate()
  })
})
