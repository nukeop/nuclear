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

  register<Params>(windowId: string, component: WindowComponent<Params>) {
    return this.#withHost((host) =>
      host.register(windowId, component as WindowComponent),
    );
  }

  open<Params>(windowId: string, request: OpenWindowRequest<Params>) {
    return this.#withHost((host) => host.open(windowId, request));
  }
}
