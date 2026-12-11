import { type ChildProcess, spawn } from 'node:child_process'

import { x } from 'tinyexec'

export interface CommandResult {
  /** `undefined` when the command could not be started at all, e.g. it is not installed. */
  exitCode: number | undefined
  stdout: string
  stderr: string
}

export interface RunOptions {
  /** Added to the current environment. */
  env?: Record<string, string>
}

export interface CommandRunner {
  run: (command: string, args: readonly string[], options?: RunOptions) => Promise<CommandResult>
}

/** Runs real processes. tinyexec takes care of Windows `.cmd` shims and PATHEXT. */
export const processRunner: CommandRunner = {
  async run(command, args, options = {}) {
    try {
      // tinyexec merges `env` over the current environment.
      const { exitCode, stdout, stderr } = await x(command, args, {
        throwOnError: false,
        // tinyexec would put the running Node's bin folder first on PATH; tools must be found on the user's own PATH.
        nodePath: false,
        nodeOptions: options.env ? { env: options.env } : undefined,
      })
      return { exitCode, stdout, stderr }
    } catch (error) {
      return {
        exitCode: undefined,
        stdout: '',
        stderr: error instanceof Error ? error.message : String(error),
      }
    }
  },
}

/** Start a command that must not keep ZCF running, such as the browser. A failure to start is ignored. */
export function spawnDetached(command: string, args: readonly string[]): void {
  const child = spawn(command, args, { detached: true, stdio: 'ignore', windowsHide: true })
  child.on('error', () => undefined)
  child.unref()
}

/** Run a command in this terminal. On Windows it goes through the shell, so `args` must be fixed, safe text. */
export function spawnInTerminal(command: string, args: readonly string[], platform: NodeJS.Platform): ChildProcess {
  return spawn(command, args, {
    stdio: 'inherit',
    // Patched Node refuses to spawn npm's .cmd shims directly (EINVAL); cmd.exe finds them.
    shell: platform === 'win32',
  })
}

export function succeeded(result: CommandResult): boolean {
  return result.exitCode === 0
}
