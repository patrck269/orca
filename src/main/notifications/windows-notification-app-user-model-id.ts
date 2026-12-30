import { app } from 'electron'
import { IS_SIDE_BY_SIDE_BUILD } from '#shared/app-lifecycle/side-by-side-build'
import { getDevInstanceIdentity } from '../startup/profile-startup/dev-instance-identity'

// Unpackaged and side-by-side runs have no Start menu shortcut registering an id, so toasts use the exe path.
export function getWindowsNotificationAppUserModelId(): string {
  return app.isPackaged && !IS_SIDE_BY_SIDE_BUILD
    ? getDevInstanceIdentity(false).appUserModelId
    : process.execPath
}
