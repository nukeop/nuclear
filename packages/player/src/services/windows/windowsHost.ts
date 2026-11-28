import type { WindowsHost } from '@nuclearplayer/plugin-sdk';

import { windowManager } from './windowManager';

export const createWindowsHost = (pluginId: string): WindowsHost => ({
  open: (windowId, { options = {} }) =>
    windowManager.open(windowId, options, { kind: 'plugin', pluginId }),
});
