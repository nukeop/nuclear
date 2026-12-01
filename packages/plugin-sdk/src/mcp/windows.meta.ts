import type { DomainMeta } from './meta';

export const WindowsAPIMeta: DomainMeta = {
  description: 'Registers React components and opens windows that show them.',
  methods: {
    register: {
      name: 'register',
      description:
        'Registers a React component for windows with this id. To replace the component, call register again with the same id. source is one TSX module. The default export of the module is the component. The props of the component are { windowId, params, currentWindow, api }. The params prop is the value passed to open. The api prop is the same API that views receive. The module can import only react, @nuclearplayer/ui, and @nuclearplayer/plugin-sdk.',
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
  },
};
