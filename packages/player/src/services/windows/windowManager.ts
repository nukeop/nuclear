import { v4 as uuid } from 'uuid';

import type {
  OpenWindowRequest,
  WindowComponent,
  WindowOptions,
} from '@nuclearplayer/plugin-sdk';

import {
  findRegisteredComponent,
  useWindowsStore,
  type OpenWindow,
  type WindowOwner,
} from '../../stores/windowsStore';
import { commands } from '../tauri/bindings';

class WindowManager {
  #previousOpen: Promise<void> = Promise.resolve();

  register(windowId: string, component: WindowComponent, owner: WindowOwner) {
    useWindowsStore
      .getState()
      .registerComponent({ windowId, owner, component });
  }

  open(windowId: string, request: OpenWindowRequest, owner: WindowOwner) {
    const opening = this.#previousOpen.then(() =>
      this.#open(windowId, request, owner),
    );
    this.#previousOpen = opening.catch(() => {});
    return opening;
  }

  async #open(
    windowId: string,
    { options = {}, params }: OpenWindowRequest,
    owner: WindowOwner,
  ) {
    const { components } = useWindowsStore.getState();
    if (!findRegisteredComponent(components, { windowId, owner })) {
      throw new Error(`No component registered for window ${windowId}`);
    }

    const label = uuid();
    await commands.windowsPrepare(label, options);

    const child = window.open('/portal-window.html', label);
    if (!child) {
      throw new Error(`Window ${windowId} could not be opened`);
    }

    child.addEventListener(
      'load',
      () =>
        this.#onPageLoad(
          { label, windowId, owner, params, window: child },
          options,
        ),
      { once: true },
    );
  }

  #onPageLoad(openWindow: OpenWindow, options: WindowOptions) {
    const { addWindow, removeWindow } = useWindowsStore.getState();

    if (options.transparent) {
      openWindow.window.document.body.style.background = 'transparent';
    }
    openWindow.window.addEventListener(
      'pagehide',
      () => removeWindow(openWindow.label),
      { once: true },
    );
    addWindow(openWindow);
  }
}

export const windowManager = new WindowManager();
