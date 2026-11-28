import { v4 as uuid } from 'uuid';

import type { WindowOptions } from '@nuclearplayer/plugin-sdk';

import { commands } from '../tauri/bindings';

export type WindowOwner =
  { kind: 'app' } | { kind: 'plugin'; pluginId: string };

type OpenWindow = {
  label: string;
  windowId: string;
  owner: WindowOwner;
};

class WindowManager {
  #windows: OpenWindow[] = [];

  async open(windowId: string, options: WindowOptions, owner: WindowOwner) {
    const label = uuid();
    await commands.windowsOpen(label, options);
    this.#windows.push({ label, windowId, owner });
  }
}

export const windowManager = new WindowManager();
