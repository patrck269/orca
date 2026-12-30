const { existsSync } = require('node:fs')
const { join } = require('node:path')

// ORCA_WIN_SIDE_BY_SIDE=1 builds a second Orca that runs beside the installed one (`--dir` only).
// Keep in step with src/shared/app-lifecycle/side-by-side-build.ts.
const SIDE_BY_SIDE_IDENTITY = {
  appId: 'com.stablyai.orca.plan',
  productName: 'Orca Plan',
  packageName: 'orca-plan'
}
const MARKER_FILE_NAME = 'ORCA_WIN_SIDE_BY_SIDE'

/** The second Orca's identity, or null for every other build. */
function sideBySideIdentity(env = process.env) {
  return env.ORCA_WIN_SIDE_BY_SIDE === '1' ? SIDE_BY_SIDE_IDENTITY : null
}

/** Refuses to package JavaScript built for the other identity: it would share the installed Orca's files. */
function assertSideBySideOutput(mainOutputDir, env = process.env) {
  const wanted = sideBySideIdentity(env) !== null
  if (existsSync(join(mainOutputDir, MARKER_FILE_NAME)) !== wanted) {
    throw new Error(
      `${mainOutputDir} was built ${wanted ? 'without' : 'with'} ORCA_WIN_SIDE_BY_SIDE=1; rebuild it with the same setting as this packaging run.`
    )
  }
  if (wanted && env.ORCA_BUNDLED_BUN_AOT_RUNTIME) {
    throw new Error(
      'ORCA_WIN_SIDE_BY_SIDE=1 cannot bundle a Bun runtime: it is built as the installed Orca.'
    )
  }
}

module.exports = { MARKER_FILE_NAME, assertSideBySideOutput, sideBySideIdentity }
