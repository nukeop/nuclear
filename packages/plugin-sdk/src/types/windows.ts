import type { WindowOptions as TauriWindowOptions } from '@tauri-apps/api/window';
import type { FC } from 'react';

export type WindowOptions = Omit<TauriWindowOptions, 'parent'>;

export type OpenWindowRequest<Params = unknown> = {
  options?: WindowOptions;
  params?: Params;
};

export type WindowComponentProps<Params = unknown> = {
  windowId: string;
  params: Params;
};

export type WindowComponent<Params = unknown> = FC<
  WindowComponentProps<Params>
>;

export type WindowHandle = {
  windowId: string;
};

export type WindowsHost = {
  register(windowId: string, component: WindowComponent): void;
  open(windowId: string, request: OpenWindowRequest): Promise<WindowHandle>;
};
