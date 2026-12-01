import type { NuclearPluginAPI, WindowsHost } from '@nuclearplayer/plugin-sdk';

import { windowManager } from './windowManager';

export const createWindowsHost = (
  pluginId: string,
  getApi: () => NuclearPluginAPI,
): WindowsHost => ({
  register: (windowId, component) =>
    windowManager.register({
      windowId,
      component,
      owner: { kind: 'plugin', pluginId },
      api: getApi(),
    }),
  open: (windowId, request) =>
    windowManager.open(windowId, request, { kind: 'plugin', pluginId }),
});
