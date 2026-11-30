import type { WindowOptions as TauriWindowOptions } from '@tauri-apps/api/window';
import type { FC } from 'react';

export type WindowOptions = Omit<TauriWindowOptions, 'parent'>;

export type OpenWindowRequest = {
  options?: WindowOptions;
};

export type WindowComponent = FC;

export type WindowsHost = {
  register(windowId: string, component: WindowComponent): void;
  open(windowId: string, request: OpenWindowRequest): Promise<void>;
};
