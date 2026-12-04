---
description: Let AI agents control Nuclear via the Model Context Protocol.
---

# MCP server

Nuclear includes a built-in [MCP](https://modelcontextprotocol.io/) server that lets your AI control the music player, doing pretty much anything that you can!

## Enable the server

1. Open Nuclear → Settings → Integrations.
2. Toggle `Enable MCP Server` on.
3. The server starts on `http://127.0.0.1:8800/mcp` (localhost only). If port 8800 is taken, it tries 8801, 8802, and so on up to 8809.
4. The **MCP Server URL** field below the toggle shows the actual URL. Click the copy button to grab it.

## Connect your AI tool

The server URL is `http://127.0.0.1:8800/mcp` using the `Streamable HTTP` transport.

{% tabs %}
{% tab title="Claude Code" %}
```bash
claude mcp add nuclear --transport http http://127.0.0.1:8800/mcp
```
{% endtab %}

{% tab title="OpenCode" %}
Add to your `opencode.json`:

```json
{
  "mcp": {
    "nuclear": {
      "type": "remote",
      "url": "http://127.0.0.1:8800/mcp"
    }
  }
}
```
{% endtab %}

{% tab title="Codex CLI" %}
Add to `~/.codex/config.toml`:

```toml
[mcp_servers.nuclear]
url = "http://127.0.0.1:8800/mcp"
```

Or via the CLI:

```bash
codex mcp add nuclear --url http://127.0.0.1:8800/mcp
```
{% endtab %}

{% tab title="Claude Desktop / Cursor / Windsurf" %}
Add to your MCP config (`claude_desktop_config.json`, `.cursor/mcp.json`, etc.):

```json
{
  "mcpServers": {
    "nuclear": {
      "url": "http://127.0.0.1:8800/mcp"
    }
  }
}
```
{% endtab %}

{% tab title="MCP Inspector" %}
```bash
npx @modelcontextprotocol/inspector
```

Enter `http://127.0.0.1:8800/mcp` as the URL and select `Streamable HTTP` as the transport.
{% endtab %}
{% endtabs %}

## Tools

Nuclear exposes four MCP tools. The server uses a hierarchical discovery pattern: start broad, drill down, then act.

### `list_methods`

Lists available methods in a domain.

| Parameter | Type   | Required | Description                                                                                                            |
| --------- | ------ | -------- | ---------------------------------------------------------------------------------------------------------------------- |
| `domain`  | string | yes      | One of: `Queue`, `Playback`, `Metadata`, `Favorites`, `Playlists`, `Dashboard`, `Providers`, `Lyrics`, `Navigation`, `Views`, `Windows`, `History`. |

Returns the method names and short descriptions for that domain.

### `method_details`

Gets full details for a single method: its description, parameter names and types, and return type.

| Parameter | Type   | Required | Description                                                       |
| --------- | ------ | -------- | ----------------------------------------------------------------- |
| `method`  | string | yes      | The method name in `Domain.method` format, e.g. `Queue.addToQueue`. |

### `describe_type`

Gets the JSON shape of a data type. Use this when `method_details` returns a parameter or return type that references a complex type.

| Parameter | Type   | Required | Description                                          |
| --------- | ------ | -------- | ---------------------------------------------------- |
| `type`    | string | yes      | The type name, e.g. `Track`, `QueueItem`, `Playlist`. |

### `call`

Calls a Nuclear API method.

| Parameter | Type   | Required | Description                                                                                    |
| --------- | ------ | -------- | ---------------------------------------------------------------------------------------------- |
| `method`  | string | yes      | The method name in `Domain.method` format, e.g. `Queue.addToQueue`.                              |
| `params`  | object | no       | A JSON object with named fields matching the method's parameters. Omit or pass `{}` for methods with no parameters. |

## Discovery workflow

An agent follows this sequence to find and call an API method:

1. Read the `list_methods` tool description to see the available domains.
2. Call `list_methods` with a domain (e.g. `Queue`) to see that domain's methods.
3. Call `method_details` (e.g. `Queue.addToQueue`) to get parameter names, types, and the return type.
4. If a parameter or return type is a complex type like `Track`, call `describe_type` to see its fields.
5. Call `call` with the method name and parameters to execute it.

Each step returns a small, focused payload to save on tokens.

## Views from MCP clients

To add a page to the left sidebar of Nuclear, call `Views.register`. Send the view as TSX source in a [`RawViewDefinition`](../plugins/views.md#types):

```typescript
type RawViewDefinition = {
  id: string;
  title: string;
  icon: string;
  source: string;
  routes: { path: string; export?: string }[];
};
```

Put all components of the view in one TSX module in `source`. To show a named export on a route, set `export` on that route to the name of the export. If you do not set `export`, Nuclear shows the default export.

The props of each component are `{ params, api }`. These props, the route paths, and `icon` are the same as in a custom view from a plugin. For more information, see [Views](../plugins/views.md).

The module can import only these packages:

* `react`
* `@nuclearplayer/ui`
* `@nuclearplayer/plugin-sdk`

You can use Tailwind classes in the module. Nuclear generates the CSS for all classes, also for classes that Nuclear itself does not use.

Nuclear keeps views from MCP clients under the plugin ID `bridge`. Thus a view opens at `/plugin/bridge/<viewId>`. By design, Nuclear does not save these views, they are ephemeral. When you start Nuclear again, the views will no longer be there, and will need to be added a new.

Example: to add a view with two pages, send this input to the `call` tool:

{% code overflow="wrap" %}
```json
{
  "method": "Views.register",
  "params": {
    "view": {
      "id": "hello",
      "title": "Hello",
      "icon": "Smile",
      "source": "export default function Hello() { return <h1 className=\"text-2xl font-bold\">Hello</h1>; }\nexport function Greeting({ params }) { return <p>Hello, {params.name}</p>; }",
      "routes": [
        { "path": "/" },
        { "path": "/greet/$name", "export": "Greeting" }
      ]
    }
  }
}
```
{% endcode %}

To remove the view, call `Views.unregister` with the input `{ "id": "hello" }`.

## Windows from MCP clients

To register a component for an extra desktop window, call `Windows.register` with `windowId` and `source`. `source` is one TSX module whose default export is the window component.

The props of the component are `{ windowId, params, currentWindow, api }`. The module can import only these packages:

* `react`
* `@nuclearplayer/ui`
* `@nuclearplayer/plugin-sdk`

To open the registered window, call `Windows.open(windowId, request)` with optional `options` and `params` inside `request`. To send a message to an open window, call `Windows.send(windowId, message)`. To close an open window, call `Windows.close(windowId)`.

Nuclear keeps windows from MCP clients under the plugin ID `bridge` and does not save them. For more information, see [Windows](../plugins/windows.md).

Example: to register and open a window that shows a message, send these inputs to the `call` tool:

{% code overflow="wrap" %}
```json
{
  "method": "Windows.register",
  "params": {
    "windowId": "status",
    "source": "import { useEffect, useState } from 'react';\nexport default function Status({ params, currentWindow }) {\n  const [text, setText] = useState(params.initialText);\n  useEffect(() => currentWindow.listen(setText), [currentWindow]);\n  return <div className=\"p-4 text-sm\">{text}</div>;\n}"
  }
}
```
{% endcode %}

{% code overflow="wrap" %}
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
{% endcode %}

## Agent skills

The Nuclear MCP server serves six agent skills through the MCP Skills Extension. Clients that support this extension load the skills automatically with no manual setup.

Supported clients (see the [MCP client matrix](https://modelcontextprotocol.io/extensions/client-matrix) for current support):

* **Claude Code**: Skills appear as `nuclear:<skill>`.
* **VS Code Copilot**: Supported.
* **Claude on the web**: Supported.
* **OpenCode**: Supported behind an experimental flag.
* **Claude Desktop**: Not supported.

### Available skills

* `nuclear`: Core guide for the MCP tools, discovery workflow, data types, and music providers.
* `nuclear-playback`: Control audio playback and edit the queue.
* `nuclear-library`: Create and organize playlists and folders, and manage favorite tracks, albums, and artists.
* `nuclear-history`: Read listening history, top artists, albums, and tracks, and plain-text listening summaries.
* `nuclear-discover`: Search for music, get artist and album details, browse charts and new releases, and get track lyrics.
* `nuclear-ui`: Navigate pages, add custom sidebar views, and control extra desktop windows.

### Manual installation

For clients that do not support the MCP Skills Extension, install the skills manually:

1. Download [nuclear-skills.zip](https://github.com/nukeop/nuclear/releases/latest/download/nuclear-skills.zip).
2. Unzip the archive into your client's skills directory (for example, `~/.claude/skills/`).
