import type {
  CurrentWindow,
  WindowHandle,
  WindowMessageListener,
} from '@nuclearplayer/plugin-sdk';

class MessageStream<Message> {
  #listeners = new Set<WindowMessageListener<Message>>();

  send(message: Message) {
    this.#listeners.forEach((listener) => listener(message));
  }

  listen(listener: WindowMessageListener<Message>) {
    this.#listeners.add(listener);
    return () => {
      this.#listeners.delete(listener);
    };
  }
}

export class WindowChannel<ToWindow = unknown, FromWindow = unknown> {
  readonly handle: WindowHandle<ToWindow, FromWindow>;
  readonly currentWindow: CurrentWindow<ToWindow, FromWindow>;

  constructor(windowId: string) {
    const toWindow = new MessageStream<ToWindow>();
    const fromWindow = new MessageStream<FromWindow>();

    this.handle = {
      windowId,
      send: (message) => toWindow.send(message),
      listen: (listener) => fromWindow.listen(listener),
    };
    this.currentWindow = {
      send: (message) => fromWindow.send(message),
      listen: (listener) => toWindow.listen(listener),
    };
  }
}
