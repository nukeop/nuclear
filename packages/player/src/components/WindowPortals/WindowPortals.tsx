import { FC } from 'react';

import {
  findRegisteredComponent,
  useWindowsStore,
} from '../../stores/windowsStore';
import { WindowPortal } from './WindowPortal';

export const WindowPortals: FC = () => {
  const windows = useWindowsStore((state) => state.windows);
  const components = useWindowsStore((state) => state.components);

  return windows.map((openWindow) => {
    const registered = findRegisteredComponent(components, openWindow);
    if (!registered || !openWindow.page) {
      return null;
    }

    return (
      <WindowPortal key={openWindow.label} target={openWindow.page}>
        <registered.component
          windowId={openWindow.windowId}
          params={openWindow.params}
          currentWindow={openWindow.channel.currentWindow}
          api={registered.api}
        />
      </WindowPortal>
    );
  });
};
