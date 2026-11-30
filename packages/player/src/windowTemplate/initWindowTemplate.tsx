import React from 'react';
import type { Root } from 'react-dom/client';

import { WindowTemplate } from './WindowTemplate';

export const initWindowTemplate = (root: Root) => {
  root.render(
    <React.StrictMode>
      <WindowTemplate />
    </React.StrictMode>,
  );
};
