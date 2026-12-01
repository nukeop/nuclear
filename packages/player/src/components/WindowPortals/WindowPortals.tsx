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
    const Component = findRegisteredComponent(components, openWindow);
    if (!Component || !openWindow.page) {
      return null;
    }

    return (
      <WindowPortal key={openWindow.label} target={openWindow.page}>
        <Component
          windowId={openWindow.windowId}
          params={openWindow.params}
          currentWindow={openWindow.channel.currentWindow}
        />
      </WindowPortal>
    );
  });
};
