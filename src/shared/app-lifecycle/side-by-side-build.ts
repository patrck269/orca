/** Substituted by electron.vite.config.ts from ORCA_WIN_SIDE_BY_SIDE; absent (off) in tests, the CLI and servers. */
declare const ORCA_WIN_SIDE_BY_SIDE: boolean | undefined

/** A second Orca beside the installed one: it must not write what the installed one reads or runs. */
export const IS_SIDE_BY_SIDE_BUILD =
  // oxlint-disable-next-line unicorn/no-typeof-undefined -- undeclared outside electron-vite builds; a bare read throws.
  typeof ORCA_WIN_SIDE_BY_SIDE !== 'undefined' && ORCA_WIN_SIDE_BY_SIDE

/** Keep in step with config/side-by-side-build.cjs. */
export const SIDE_BY_SIDE_APP_NAME = 'Orca Plan'
export const SIDE_BY_SIDE_FOLDER_NAME = 'orca-plan'
