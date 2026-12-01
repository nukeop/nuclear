import { v4 as uuid } from 'uuid';

import type {
  OpenWindowRequest,
  WindowComponent,
  WindowHandle,
  WindowOptions,
} from '@nuclearplayer/plugin-sdk';

import {
  findOpenWindow,
  findRegisteredComponent,
  useWindowsStore,
  type OpenWindow,
  type WindowOwner,
} from '../../stores/windowsStore';
import { commands } from '../tauri/bindings';
import { WindowChannel } from './WindowChannel';

class WindowManager {
  #openQueue: Promise<void> = Promise.resolve();

  register(windowId: string, component: WindowComponent, owner: WindowOwner) {
    useWindowsStore
      .getState()
      .registerComponent({ windowId, owner, component });
  }

  async open(
    windowId: string,
    { options = {}, params }: OpenWindowRequest,
    owner: WindowOwner,
  ): Promise<WindowHandle> {
    const { windows, components, addWindow, removeWindow } =
      useWindowsStore.getState();

    const openWindow = findOpenWindow(windows, { windowId, owner });
    if (openWindow) {
      return openWindow.handle;
    }
    if (!findRegisteredComponent(components, { windowId, owner })) {
      throw new Error(`No component registered for window ${windowId}`);
    }

    const channel = new WindowChannel(windowId);
    const newWindow: OpenWindow = {
      label: uuid(),
      windowId,
      owner,
      params,
      handle: channel.handle,
      currentWindow: channel.currentWindow,
    };
    addWindow(newWindow);

    try {
      await this.#inQueue(() => this.#openPage(newWindow, options));
    } catch (error) {
      removeWindow(newWindow.label);
      throw error;
    }
    return newWindow.handle;
  }

  #inQueue(task: () => Promise<void>) {
    const turn = this.#openQueue.then(task);
    this.#openQueue = turn.catch(() => {});
    return turn;
  }

  async #openPage({ label, windowId }: OpenWindow, options: WindowOptions) {
    await commands.windowsPrepare(label, options);

    const page = window.open('/portal-window.html', label);
    if (!page) {
      throw new Error(`Window ${windowId} could not be opened`);
    }

    page.addEventListener(
      'load',
      () => this.#onPageLoad(label, page, options),
      { once: true },
    );
  }

  #onPageLoad(label: string, page: Window, options: WindowOptions) {
    const { setWindowPage, removeWindow } = useWindowsStore.getState();

    if (options.transparent) {
      page.document.body.style.background = 'transparent';
    }
    page.addEventListener('pagehide', () => removeWindow(label), {
      once: true,
    });
    setWindowPage(label, page);
  }
}

export const windowManager = new WindowManager();
