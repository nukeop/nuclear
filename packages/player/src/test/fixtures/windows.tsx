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

export const RAW_GREETING_WINDOW = {
  windowId: 'greeting',
  source: `
    import type { WindowComponentProps } from '@nuclearplayer/plugin-sdk';

    export default function Greeting({ windowId, params }: WindowComponentProps<{ name: string }>) {
      return <div data-testid="greeting">{'Hello ' + params.name + ' from ' + windowId}</div>;
    }
  `,
};

export const RAW_NOW_PLAYING_WINDOW = {
  windowId: 'now-playing',
  source: `
    import { useEffect, useState } from 'react';
    import type { WindowComponentProps } from '@nuclearplayer/plugin-sdk';

    export default function NowPlaying({ api }: WindowComponentProps) {
      const [title, setTitle] = useState('');

      useEffect(() => {
        api.Queue.getCurrentItem().then((item) => setTitle(item.track.title));
      }, [api]);

      if (!title) {
        return null;
      }
      return <div data-testid="now-playing">{'Now playing ' + title}</div>;
    }
  `,
};

export const RAW_MESSAGE_BOARD_WINDOW = {
  windowId: 'message-board',
  source: `
    import { useEffect, useState } from 'react';
    import type { WindowComponentProps } from '@nuclearplayer/plugin-sdk';

    export default function MessageBoard({ currentWindow }: WindowComponentProps<unknown, string>) {
      const [message, setMessage] = useState('');

      useEffect(() => currentWindow.listen(setMessage), [currentWindow]);

      return <div data-testid="message-board">{message}</div>;
    }
  `,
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
