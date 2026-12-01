import { useEffect, useState } from 'react';

import type { WindowComponent } from '@nuclearplayer/plugin-sdk';

export const TEST_WINDOW_OPTIONS = {
  title: 'Test window',
  width: 360,
  height: 120,
  resizable: false,
  decorations: false,
  alwaysOnTop: true,
};

export const OTHER_TEST_WINDOW_OPTIONS = {
  title: 'Other test window',
  width: 640,
  height: 480,
  resizable: true,
  decorations: true,
  alwaysOnTop: false,
};

export const TestWindowComponent: WindowComponent<unknown, string, string> = ({
  windowId,
  params,
  currentWindow,
}) => {
  const [message, setMessage] = useState('');

  useEffect(
    () => currentWindow.listen((received) => setMessage(received)),
    [currentWindow],
  );

  useEffect(() => {
    currentWindow.send(`Hello from ${windowId}`);
  }, [currentWindow, windowId]);

  return (
    <>
      <div data-testid="window-component">{`Plugin component in ${windowId}`}</div>
      <div data-testid="window-params">{JSON.stringify(params)}</div>
      <div data-testid="window-message">{message}</div>
    </>
  );
};
