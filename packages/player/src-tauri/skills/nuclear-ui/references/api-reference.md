# Nuclear UI API Reference

This file lists the methods in the `Navigation`, `Views`, and `Windows` domains. Use `describe_type` to get the JSON shape of any data type.

## Navigation

Navigate the player UI like the browser history API: open a page, go back and forward, and get the current location.

| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `Navigation.navigate` | `path: string` | `void` | Open the page at a route path of the player, for example `/dashboard`, `/search?q=radiohead`, `/artist/<providerId>/<artistId>`, `/album/<providerId>/<albumId>`, `/playlists/<playlistId>`, `/favorites/tracks`, `/history`, `/lyrics`. |
| `Navigation.back` | (none) | `void` | Go back one page in the navigation history. |
| `Navigation.forward` | (none) | `void` | Go forward one page in the navigation history. |
| `Navigation.current` | (none) | `NavigationLocation` | Get the location of the page that the user looks at. |

## Views

Add views to the left sidebar of the player. Views open at `/plugin/bridge/<viewId>`. Nuclear does not save views after a restart.

| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `Views.register` | `view: RawViewDefinition` | `void` | Add a view to the left sidebar. To replace a view, call `Views.register` again with the same `id`. |
| `Views.unregister` | `id: string` | `void` | Remove the view with this `id`. If the view is open, Nuclear opens the dashboard. |

## Windows

Register React components, open extra desktop windows that show them, send messages to the windows, and close them. Nuclear does not save windows after a restart.

| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `Windows.register` | `windowId: string`, `source: WindowComponentSource` | `void` | Register a React component for windows with this `windowId`. To replace the component, call `Windows.register` again with the same `windowId`. |
| `Windows.open` | `windowId: string`, `request: OpenWindowRequest` | `void` | Open a window that shows the component registered for this `windowId`. Use `request` to set window `options` and `params` for the component. If a window with this `windowId` is open, nothing changes. |
| `Windows.send` | `windowId: string`, `message: any` | `void` | Send a message to the open window with this `windowId`. The component receives the message through `currentWindow.listen`. If no window with this `windowId` is open, `Windows.send` returns an error. |
| `Windows.close` | `windowId: string` | `void` | Close the open window with this `windowId`. If no window with this `windowId` is open, nothing changes. |
