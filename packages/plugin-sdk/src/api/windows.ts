import type {
  OpenWindowRequest,
  WindowComponent,
  WindowsHost,
} from '../types/windows';

export class WindowsAPI {
  #host?: WindowsHost;

  constructor(host?: WindowsHost) {
    this.#host = host;
  }

  #withHost<T>(fn: (host: WindowsHost) => T): T {
    const host = this.#host;
    if (!host) {
      throw new Error('Windows host not available');
    }
    return fn(host);
  }

  register(windowId: string, component: WindowComponent) {
    return this.#withHost((host) => host.register(windowId, component));
  }

  open(windowId: string, request: OpenWindowRequest) {
    return this.#withHost((host) => host.open(windowId, request));
  }
}
