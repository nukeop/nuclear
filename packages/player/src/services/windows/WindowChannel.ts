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
  #windowId: string;
  #closed = false;
  #closing = new MessageStream<void>();

  constructor(windowId: string, close: () => void) {
    this.#windowId = windowId;
    const toWindow = new MessageStream<ToWindow>();
    const fromWindow = new MessageStream<FromWindow>();

    this.handle = {
      windowId,
      send: (message) => {
        this.#assertOpen();
        toWindow.send(message);
      },
      listen: (listener) => fromWindow.listen(listener),
      close,
      onClose: (listener) => this.#closing.listen(listener),
    };
    this.currentWindow = {
      send: (message) => fromWindow.send(message),
      listen: (listener) => toWindow.listen(listener),
      close,
    };
  }

  markClosed() {
    if (this.#closed) {
      return;
    }
    this.#closed = true;
    this.#closing.send();
  }

  #assertOpen() {
    if (this.#closed) {
      throw new Error(`Window ${this.#windowId} is not open`);
    }
  }
}
