---
description: Open extra desktop windows from a plugin and send messages to them.
---

# Windows

## Windows API for plugins

Use the Windows API to open separate desktop windows that can show any React component. Each window has the same player state, theme, and SDK access as the main window.

{% hint style="info" %}
Access the Windows API via `api.Windows.*` in your plugin's lifecycle hooks.
{% endhint %}

---

## Usage

This example registers a `status` window, opens it with initial params, exchanges messages with it, and closes it when the plugin disables.

```tsx
import { useEffect, useState } from 'react';
import type {
  NuclearPlugin,
  NuclearPluginAPI,
  WindowComponent,
  WindowHandle,
} from '@nuclearplayer/plugin-sdk';

type StatusParams = { initialText: string };
type ToStatusWindow = { text: string };
type FromStatusWindow = { ready: true };

const StatusPanel: WindowComponent<
  StatusParams,
  ToStatusWindow,
  FromStatusWindow
> = ({ params, currentWindow }) => {
  const [text, setText] = useState(params.initialText);

  useEffect(() => {
    const stop = currentWindow.listen((message) => {
      setText(message.text);
    });
    currentWindow.send({ ready: true });
    return stop;
  }, [currentWindow]);

  return (
    <div>
      <p>{text}</p>
      <button onClick={() => currentWindow.close()}>Close</button>
    </div>
  );
};

let handle: WindowHandle<ToStatusWindow, FromStatusWindow> | undefined;

const plugin: NuclearPlugin = {
  async onEnable(api: NuclearPluginAPI) {
    api.Windows.register('status', StatusPanel);
    handle = await api.Windows.open<
      StatusParams,
      ToStatusWindow,
      FromStatusWindow
    >('status', {
      options: { title: 'Status', width: 320, height: 180 },
      params: { initialText: 'Connected' },
    });

    handle.listen((message) => {
      if (message.ready) {
        handle?.send({ text: 'Playback active' });
      }
    });
  },
  async onDisable(api: NuclearPluginAPI) {
    await api.Windows.close('status');
    handle = undefined;
  },
};

export default plugin;
```

### Window options

The `options` field in `OpenWindowRequest` accepts Tauri [`WindowOptions`](https://v2.tauri.app/reference/javascript/api/namespacewindow/#windowoptions) without `parent`.

### Messages

To send a message from the plugin to the window, call `handle.send(message)` or `api.Windows.send(windowId, message)`. In the component, call `currentWindow.listen(listener)` to receive those messages.

To send a message from the window to the plugin, call `currentWindow.send(message)`. In the plugin, call `handle.listen(listener)` to receive those messages.

Both `listen` methods return an unsubscribe function, so you can return the result directly from `useEffect`.

Use the `ToWindow` and `FromWindow` type parameters on `WindowComponent<Params, ToWindow, FromWindow>` and `api.Windows.open` to type both message directions.

### Closing windows

Close a window with `handle.close()`, `currentWindow.close()`, or `api.Windows.close(windowId)`.

Call `handle.onClose(listener)` to run a callback when the window closes. This listener fires however the window closes, including the OS close button.

Nuclear closes all windows of a plugin when the user disables or removes the plugin. Nuclear also closes all open windows when the main window closes or reloads.

### Behaviour rules

* If you call `register` again with the same `windowId`, Nuclear replaces the registered component.
* If you call `open` for a `windowId` that is already open, Nuclear returns the existing `WindowHandle` and changes nothing.
* If you call `open` for a `windowId` with no registered component, Nuclear throws `No component registered for window <id>`.
* If you call `send` or `handle.send` for a window that is not open, Nuclear throws `Window <id> is not open`.
* If you call `close` for a window that is not open, nothing changes.
* Window IDs are per plugin, so two plugins can use the same `windowId`.

---

## Reference

### Methods

| Method | Parameters | Returns | Description |
| ------ | ---------- | ------- | ----------- |
| `api.Windows.register` | `windowId: string, component: WindowComponent<Params, ToWindow, FromWindow>` | `void` | Registers the component for `windowId`. |
| `api.Windows.open` | `windowId: string, request: OpenWindowRequest<Params>` | `Promise<WindowHandle<ToWindow, FromWindow>>` | Opens the window with `options` and `params`, and returns its handle. |
| `api.Windows.send` | `windowId: string, message: ToWindow` | `void` | Sends a message to the open window. |
| `api.Windows.close` | `windowId: string` | `Promise<void>` | Closes the open window. |

### Types

```typescript
type WindowOptions = Omit<TauriWindowOptions, 'parent'>;

type OpenWindowRequest<Params = unknown> = {
  options?: WindowOptions;
  params?: Params;
};

type WindowMessageListener<Message = unknown> = (
  message: Message,
) => void;

type WindowMessenger<Outgoing, Incoming> = {
  send(message: Outgoing): void;
  listen(listener: WindowMessageListener<Incoming>): () => void;
};

type CurrentWindow<
  ToWindow = unknown,
  FromWindow = unknown,
> = WindowMessenger<FromWindow, ToWindow> & {
  close(): void;
};

type WindowHandle<
  ToWindow = unknown,
  FromWindow = unknown,
> = WindowMessenger<ToWindow, FromWindow> & {
  windowId: string;
  close(): void;
  onClose(listener: () => void): () => void;
};

type WindowComponentProps<
  Params = unknown,
  ToWindow = unknown,
  FromWindow = unknown,
> = {
  windowId: string;
  params: Params;
  currentWindow: CurrentWindow<ToWindow, FromWindow>;
  api: NuclearPluginAPI;
};

type WindowComponent<
  Params = unknown,
  ToWindow = unknown,
  FromWindow = unknown,
> = FC<WindowComponentProps<Params, ToWindow, FromWindow>>;

type WindowsHost = {
  register(windowId: string, component: WindowComponent): void;
  open(windowId: string, request: OpenWindowRequest): Promise<WindowHandle>;
  send(windowId: string, message: unknown): void;
  close(windowId: string): Promise<void>;
};
```

For more information, see [MCP server](../integrations/mcp-server.md#windows-from-mcp-clients).
