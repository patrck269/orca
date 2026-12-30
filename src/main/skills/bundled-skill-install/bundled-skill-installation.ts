import type {
  BundledSkillInstallResult,
  BundledSkillPlan
} from '#shared/skills/bundled/bundled-skill-plan'
import { SIDE_BY_SIDE_APP_NAME } from '#shared/app-lifecycle/side-by-side-app-name'
import { IS_SIDE_BY_SIDE_BUILD } from '#shared/app-lifecycle/side-by-side-build'
import { BUNDLED_SKILL_SOURCES } from './bundled-skill-sources'
import {
  autoUpdateBundledSkills,
  executeBundledSkillPlan,
  type BundledSkillExecuteInput
} from './bundled-skill-plan-execution'
import { nativeBundledSkillFilesystem } from './bundled-skill-filesystem'
import { buildBundledSkillPlan } from './bundled-skill-plan'

export type BundledSkillServiceInput = Omit<BundledSkillExecuteInput, 'filesystem' | 'sources'> &
  Partial<Pick<BundledSkillExecuteInput, 'filesystem' | 'sources'>>

function withDefaults(input: BundledSkillServiceInput): BundledSkillExecuteInput {
  return {
    destination: input.destination,
    agents: input.agents,
    providerRootOverrides: input.providerRootOverrides,
    names: input.names,
    force: input.force,
    installedOnly: input.installedOnly,
    stateDirectory: input.stateDirectory,
    lockTimeoutMs: input.lockTimeoutMs,
    filesystem: input.filesystem ?? nativeBundledSkillFilesystem,
    sources: input.sources ?? BUNDLED_SKILL_SOURCES
  }
}

export async function previewBundledSkillInstall(
  input: BundledSkillServiceInput
): Promise<BundledSkillPlan> {
  return (await buildBundledSkillPlan(withDefaults(input))).plan
}

/** Execute by preview digest, never by client-supplied operations. */
export async function installBundledSkills(
  input: BundledSkillServiceInput,
  planDigest: string
): Promise<BundledSkillInstallResult> {
  if (IS_SIDE_BY_SIDE_BUILD) {
    throw new Error(
      `${SIDE_BY_SIDE_APP_NAME} leaves the shared agent skills to the installed Orca. Install them there.`
    )
  }
  return executeBundledSkillPlan(withDefaults(input), planDigest)
}

/** Silent path: updates only hash-verified Orca copies of `names`, planned under the same locks. */
export async function autoUpdateInstalledBundledSkills(
  input: BundledSkillServiceInput & { names: readonly string[]; recordOnly?: boolean }
): Promise<BundledSkillInstallResult> {
  if (IS_SIDE_BY_SIDE_BUILD) {
    return { scope: input.destination.scope, skills: [] }
  }
  return autoUpdateBundledSkills({
    destination: input.destination,
    agents: input.agents,
    providerRootOverrides: input.providerRootOverrides,
    names: input.names,
    force: input.force,
    installedOnly: input.installedOnly,
    stateDirectory: input.stateDirectory,
    lockTimeoutMs: input.lockTimeoutMs,
    filesystem: input.filesystem ?? nativeBundledSkillFilesystem,
    sources: input.sources ?? BUNDLED_SKILL_SOURCES,
    recordOnly: input.recordOnly
  })
}
