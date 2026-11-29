import { isTauri } from '@tauri-apps/api/core';
import {
  getCurrentWindow,
  type Window as TauriWindow,
} from '@tauri-apps/api/window';
import { act, screen } from '@testing-library/react';
import ReactDOM, { type Root } from 'react-dom/client';

import { startApp } from '../startApp';

let mountedRoot: Root | undefined;

export const WindowTemplateWrapper = {
  reset() {
    if (mountedRoot) {
      const root = mountedRoot;
      act(() => root.unmount());
      mountedRoot = undefined;
    }
    document.body.replaceChildren();
  },

  async startWindow(label: string) {
    vi.mocked(getCurrentWindow).mockReturnValue({ label } as TauriWindow);
    vi.mocked(isTauri).mockReturnValue(true);

    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = ReactDOM.createRoot(container);
    mountedRoot = root;

    await act(() => startApp(root));
    await screen.findByTestId('window-template');
  },

  get template() {
    return screen.getByTestId('window-template');
  },
};
