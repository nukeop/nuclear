import { act, screen } from '@testing-library/react';
import ReactDOM, { type Root } from 'react-dom/client';

import { initWindowTemplate } from './initWindowTemplate';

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

  async startWindow() {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = ReactDOM.createRoot(container);
    mountedRoot = root;

    act(() => initWindowTemplate(root));
    await screen.findByTestId('window-template');
  },

  get template() {
    return screen.getByTestId('window-template');
  },
};
