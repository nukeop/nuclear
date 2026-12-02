---
name: nuclear-ui
description: Control the Nuclear UI through MCP tools. Navigate pages, add custom sidebar views, and open extra desktop windows. Use this skill when a user tells you to open a page, go back or forward, check the current page, add a sidebar view, or open, update, or close a desktop window.
---

# Control the Nuclear UI through MCP

The `nuclear` skill explains the four MCP tools and the discovery workflow. Use `describe_type` to get the JSON shape of any data type.

This skill covers three domains:

- `Navigation`: Open a page of the player, go back and forward, and get the current page.
- `Views`: Add your own pages to the left sidebar as TSX source.
- `Windows`: Register React components, open extra desktop windows, send messages to them, and close them.

## Recipes

### Open a page of the player

```
call { method: "Navigation.navigate", params: { path: "/search?q=radiohead" } }
call { method: "Navigation.back" }
call { method: "Navigation.forward" }
call { method: "Navigation.current" }
```

`Navigation.navigate` opens the page at a route path of the player. Examples: `/dashboard`, `/search?q=radiohead`, `/artist/<providerId>/<artistId>`, `/album/<providerId>/<albumId>`, `/playlists/<playlistId>`, `/favorites/tracks`, `/history`, `/lyrics`.

`Navigation.current` returns a `NavigationLocation`: `{ href, pathname, search, hash }`.

### Add a page to the sidebar

```json
{
  "method": "Views.register",
  "params": {
    "view": {
      "id": "hello",
      "title": "Hello",
      "icon": "Smile",
      "source": "export default function Hello() { return <h1 className=\"text-2xl\">Hello</h1>; }\nexport function Greeting({ params }) { return <p>Hello, {params.name}</p>; }",
      "routes": [
        { "path": "/" },
        { "path": "/greet/$name", "export": "Greeting" }
      ]
    }
  }
}
```

- `source` is one TSX module. For each route, Nuclear renders the named `export`. If `export` is not set, Nuclear renders the default export.
- Nuclear passes `{ params, api }` to each component. The `$name` segments in a path become `params`. If more than one route matches, Nuclear uses the first match.
- The module can import only `react`, `@nuclearplayer/ui`, and `@nuclearplayer/plugin-sdk`. You can use all Tailwind classes, including classes that the player does not use.
- `icon` is the name of a Lucide icon.
- The view opens at `/plugin/bridge/<viewId>`. To open the view, call `Navigation.navigate`.
- To replace a view, call `Views.register` again with the same `id`. If the view is open, Nuclear renders the new version.
- To remove a view, call `Views.unregister` with `{ id }`. If the view is open, Nuclear opens the dashboard.
- Nuclear does not save views after a restart.

### Open and control a desktop window

First, register a component with `Windows.register`:

```json
{
  "method": "Windows.register",
  "params": {
    "windowId": "status",
    "source": "import { useEffect, useState } from 'react';\nexport default function Status({ params, currentWindow }) {\n  const [text, setText] = useState(params.initialText);\n  useEffect(() => currentWindow.listen(setText), [currentWindow]);\n  return <div className=\"p-4 text-sm\">{text}</div>;\n}"
  }
}
```

Next, open the window with `Windows.open`:

```json
{
  "method": "Windows.open",
  "params": {
    "windowId": "status",
    "request": {
      "options": { "title": "Status", "width": 320, "height": 140 },
      "params": { "initialText": "Ready" }
    }
  }
}
```

To send a message to the open window, call `Windows.send`:

```json
{
  "method": "Windows.send",
  "params": {
    "windowId": "status",
    "message": "Playback active"
  }
}
```

To close the open window, call `Windows.close`:

```json
{
  "method": "Windows.close",
  "params": { "windowId": "status" }
}
```

Rules for `Windows`:

- `source` is one TSX module whose default export is the window component.
- Nuclear passes `{ windowId, params, currentWindow, api }` to the component. `params` comes from `request.params`. `api` is the same API that views receive.
- The module can import only `react`, `@nuclearplayer/ui`, and `@nuclearplayer/plugin-sdk`. You can use all Tailwind classes.
- Inside the component, call `currentWindow.listen(listener)` to receive messages from `Windows.send`. It returns a function that stops the listener.
- Inside the component, call `currentWindow.close()` to close the window.
- `request.options` accepts Tauri window options such as `title`, `width`, `height`, `resizable`, `decorations`, `transparent`, and `alwaysOnTop`.
- To replace a component, call `Windows.register` again with the same `windowId`.
- If a window with `windowId` is open, `Windows.open` changes nothing.
- If no window with `windowId` is open, `Windows.send` returns an error, and `Windows.close` is a no-op.
- Nuclear does not save windows after a restart.

## Reference

For the full list of methods in `Navigation`, `Views`, and `Windows`, refer to [api-reference.md](references/api-reference.md).
