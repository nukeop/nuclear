import type { DomainMeta } from './meta';

export const WindowsAPIMeta: DomainMeta = {
  description:
    'Registers React components, opens windows that show them, sends messages to the windows, and closes them.',
  methods: {
    register: {
      name: 'register',
      description:
        'Registers a React component for windows with this id. To replace the component, call register again with the same id. source is one TSX module. The default export of the module is the component. The props of the component are { windowId, params, currentWindow, api }. The params prop is the value passed to open. The api prop is the same API that views receive. To receive the messages from Windows.send, call currentWindow.listen(listener). It returns a function that stops the listener. To close the window from the component, call currentWindow.close(). The module can import only react, @nuclearplayer/ui, and @nuclearplayer/plugin-sdk.',
      params: [
        { name: 'windowId', type: 'string' },
        { name: 'source', type: 'WindowComponentSource' },
      ],
      returns: 'void',
    },
    open: {
      name: 'open',
      description:
        'Opens a window that shows the component registered for this id. Use request to set window options and params for the component. If a window with this id is open, nothing changes.',
      params: [
        { name: 'windowId', type: 'string' },
        { name: 'request', type: 'OpenWindowRequest' },
      ],
      returns: 'void',
    },
    send: {
      name: 'send',
      description:
        'Sends a message to the open window with this id. The component receives the message through currentWindow.listen. The message can be any JSON value. If no window with this id is open, send gives an error.',
      params: [
        { name: 'windowId', type: 'string' },
        { name: 'message', type: 'any' },
      ],
      returns: 'void',
    },
    close: {
      name: 'close',
      description:
        'Closes the open window with this id. If no window with this id is open, nothing changes.',
      params: [{ name: 'windowId', type: 'string' }],
      returns: 'void',
    },
  },
};
