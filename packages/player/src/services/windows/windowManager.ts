import isEqual from 'lodash-es/isEqual';
import { v4 as uuid } from 'uuid';

import type {
  OpenWindowRequest,
  WindowHandle,
  WindowOptions,
} from '@nuclearplayer/plugin-sdk';

import {
  findOpenWindow,
  findRegisteredComponent,
  useWindowsStore,
  type OpenWindow,
  type RegisteredComponent,
  type WindowOwner,
} from '../../stores/windowsStore';
import { commands } from '../tauri/bindings';
import { WindowChannel } from './WindowChannel';

class WindowManager {
  #openQueue: Promise<void> = Promise.resolve();

  register(registered: RegisteredComponent) {
    useWindowsStore.getState().registerComponent(registered);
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
      return openWindow.channel.handle;
    }
    if (!findRegisteredComponent(components, { windowId, owner })) {
      throw new Error(`No component registered for window ${windowId}`);
    }

    const label = uuid();
    const newWindow: OpenWindow = {
      label,
      windowId,
      owner,
      params,
      channel: new WindowChannel(windowId, () => this.#close(newWindow)),
    };
    addWindow(newWindow);

    try {
      await this.#inQueue(() => this.#openPage(newWindow, options));
    } catch (error) {
      removeWindow(label);
      throw error;
    }
    return newWindow.channel.handle;
  }

  send(windowId: string, message: unknown, owner: WindowOwner) {
    const { windows } = useWindowsStore.getState();
    const openWindow = findOpenWindow(windows, { windowId, owner });
    if (!openWindow) {
      throw new Error(`Window ${windowId} is not open`);
    }
    openWindow.channel.handle.send(message);
  }

  async close(windowId: string, owner: WindowOwner) {
    const { windows } = useWindowsStore.getState();
    const openWindow = findOpenWindow(windows, { windowId, owner });
    if (openWindow) {
      await this.#close(openWindow);
    }
  }

  async closeOwnedBy(owner: WindowOwner) {
    const { windows } = useWindowsStore.getState();
    const owned = windows.filter((openWindow) =>
      isEqual(openWindow.owner, owner),
    );
    await Promise.all(owned.map((openWindow) => this.#close(openWindow)));
  }

  async #close(openWindow: OpenWindow) {
    await commands.windowsClose(openWindow.label);
    this.#onPageHide(openWindow);
  }

  #inQueue(task: () => Promise<void>) {
    const turn = this.#openQueue.then(task);
    this.#openQueue = turn.catch(() => {});
    return turn;
  }

  async #openPage(openWindow: OpenWindow, options: WindowOptions) {
    await commands.windowsPrepare(openWindow.label, options);

    const page = window.open('/portal-window.html', openWindow.label);
    if (!page) {
      throw new Error(`Window ${openWindow.windowId} could not be opened`);
    }

    page.addEventListener(
      'load',
      () => this.#onPageLoad(openWindow, page, options),
      { once: true },
    );
  }

  #onPageLoad(openWindow: OpenWindow, page: Window, options: WindowOptions) {
    if (options.transparent) {
      page.document.body.style.background = 'transparent';
    }
    page.addEventListener('pagehide', () => this.#onPageHide(openWindow), {
      once: true,
    });
    useWindowsStore.getState().setWindowPage(openWindow.label, page);
  }

  #onPageHide({ label, channel }: OpenWindow) {
    useWindowsStore.getState().removeWindow(label);
    channel.markClosed();
  }
}

export const windowManager = new WindowManager();
