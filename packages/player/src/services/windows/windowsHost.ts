import type { WindowsHost } from '@nuclearplayer/plugin-sdk';

import { windowManager } from './windowManager';

export const createWindowsHost = (pluginId: string): WindowsHost => ({
  register: (windowId, component) =>
    windowManager.register(windowId, component, { kind: 'plugin', pluginId }),
  open: (windowId, { options = {} }) =>
    windowManager.open(windowId, options, { kind: 'plugin', pluginId }),
});
