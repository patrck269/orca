import { app } from 'electron'
import { IS_SIDE_BY_SIDE_BUILD } from '#shared/app-lifecycle/side-by-side-build'

/** Whether this copy may look for app updates: a release would install over the installed Orca. */
export function supportsSelfUpdate(): boolean {
  return app.isPackaged && !IS_SIDE_BY_SIDE_BUILD
}
