import type { WindowOptions as TauriWindowOptions } from '@tauri-apps/api/window';

export type WindowOptions = Omit<TauriWindowOptions, 'parent'>;

export type OpenWindowRequest = {
  options?: WindowOptions;
};

export type WindowsHost = {
  open(windowId: string, request: OpenWindowRequest): Promise<void>;
};
