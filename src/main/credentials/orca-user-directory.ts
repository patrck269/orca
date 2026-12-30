import { mkdir, stat } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import {
  IS_SIDE_BY_SIDE_BUILD,
  SIDE_BY_SIDE_FOLDER_NAME
} from '#shared/app-lifecycle/side-by-side-build'

/** Holds `.orca`: the user's home, or a side-by-side build's own data folder. */
export function orcaUserHome(): string {
  if (!IS_SIDE_BY_SIDE_BUILD) {
    return homedir()
  }
  // Main sets it before anything spawns, so every child agrees.
  return (
    process.env.ORCA_USER_DATA_PATH ||
    join(homedir(), 'AppData', 'Roaming', SIDE_BY_SIDE_FOLDER_NAME)
  )
}

export function orcaUserDir(): string {
  return join(orcaUserHome(), '.orca')
}

export async function ensureOrcaUserDir(): Promise<void> {
  const dir = orcaUserDir()
  try {
    await stat(dir)
  } catch {
    await mkdir(dir, { recursive: true })
  }
}
