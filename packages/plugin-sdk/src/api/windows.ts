import type {
  OpenWindowRequest,
  WindowComponent,
  WindowHandle,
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

  register<Params, ToWindow, FromWindow>(
    windowId: string,
    component: WindowComponent<Params, ToWindow, FromWindow>,
  ) {
    return this.#withHost((host) =>
      host.register(windowId, component as WindowComponent),
    );
  }

  open<Params, ToWindow, FromWindow>(
    windowId: string,
    request: OpenWindowRequest<Params>,
  ) {
    return this.#withHost(
      (host) =>
        host.open(windowId, request) as Promise<
          WindowHandle<ToWindow, FromWindow>
        >,
    );
  }

  send<ToWindow>(windowId: string, message: ToWindow) {
    return this.#withHost((host) => host.send(windowId, message));
  }

  close(windowId: string) {
    return this.#withHost((host) => host.close(windowId));
  }
}
