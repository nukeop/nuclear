import { act, screen } from '@testing-library/react';
import ReactDOM, { type Root } from 'react-dom/client';

import { windowMocks } from '../test/utils/windowMocks';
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
    windowMocks.reset();
  },

  async startWindow(label = 'test-window-label') {
    windowMocks.setCurrentLabel(label);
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
