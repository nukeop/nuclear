---
name: nuclear
description: Core guide for the Nuclear music player MCP tools. Use this skill when you start using Nuclear MCP tools, need to discover domains, methods, or data types, pass parameters to call, or list and inspect music providers. Read this skill first for any task that controls Nuclear.
---

# Control Nuclear through MCP

Nuclear exposes four MCP tools that control the music player. There are three tools that handle discovery, and one tool for executing methods.

## Tools

| Tool | Input | Purpose |
|------|-------|---------|
| `list_methods` | `{ domain: string }` | List the methods in a domain |
| `method_details` | `{ method: string }` | Get the parameters, types, and return type of a method |
| `describe_type` | `{ type: string }` | Get the JSON shape of a data type |
| `call` | `{ method: string, params: object }` | Execute a method |

Use the `Domain.method` format for method names in `method_details` and `call`.

## Available domains

Nuclear groups its API into 12 domains. Separate domain skills cover the methods and recipes for each area:

| Domain | Skill | Description |
|--------|-------|-------------|
| `Providers` | `nuclear` | List and inspect the registered music providers. |
| `Queue` | `nuclear-playback` | Add, remove, and reorder tracks. Navigate the queue. Get the queue and its play order. |
| `Playback` | `nuclear-playback` | Play, pause, stop, and seek. Get the playback state. Set volume, mute, shuffle, and repeat. |
| `Playlists` | `nuclear-library` | Create, edit, delete, and import playlists. Save the queue. Manage playlist folders. |
| `Favorites` | `nuclear-library` | Add, remove, and check favorite tracks, albums, and artists. |
| `History` | `nuclear-history` | Read listening history, listening stats, and plain-text listening summaries. |
| `Metadata` | `nuclear-discover` | Search for music. Fetch artist bios, albums, and top tracks. |
| `Dashboard` | `nuclear-discover` | Fetch top tracks, top artists, top albums, editorial playlists, and new releases. |
| `Lyrics` | `nuclear-discover` | Fetch the lyrics of a track. |
| `Navigation` | `nuclear-ui` | Open a page of the player. Go back and forward. Get the current page. |
| `Views` | `nuclear-ui` | Add custom TSX pages to the left sidebar. |
| `Windows` | `nuclear-ui` | Register TSX components, open desktop windows, send messages, and close windows. |

## Discovery workflow

Discover a method before you call it. Do not guess parameter names or types.

1. Call `list_methods` with a domain to list its methods.
2. Call `method_details` with `Domain.method` to get the parameter names, parameter types, and return type.
3. If a parameter or return type is complex (for example, `Track`), call `describe_type` to get its fields.
4. Call `call` with the method name and a `params` object.

```text
list_methods { domain: "Queue" }
  -> getQueue, getCurrentItem, addToQueue, addNext, clearQueue, ...

method_details { method: "Queue.addToQueue" }
  -> params: [{ name: "tracks", type: "Track[]" }], returns: "void"

describe_type { type: "Track" }
  -> { title: string, artists: ArtistCredit[], source: ProviderRef, ... }

call { method: "Queue.addToQueue", params: { tracks: [...] } }
```

## Parameter passing

- Pass parameters as a JSON object with named fields, not as positional arguments.
- If a method has no parameters, omit `params` or pass `{}`.
- If a method returns `void`, `call` returns `null`.
- If `call` fails, it returns an error that describes the cause: unknown domain, unknown method, or missing parameter.

## Providers

Most `Metadata` methods, `Dashboard` methods, and `Lyrics.getLyricsForTrack` accept an optional `providerId` parameter. Use the `Providers` domain to find available providers first.

| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `Providers.list` | `kind?: string` | `ProviderDescriptor[]` | List all registered providers, optionally filtered by kind (`metadata`, `streaming`, `lyrics`, `dashboard`). |
| `Providers.get` | `id: string, kind: string` | `ProviderDescriptor \| undefined` | Get a specific provider by ID and kind. |

### Find a provider first

Call `Providers.list` to see the available providers for a kind:

```text
call { method: "Providers.list", params: { kind: "metadata" } }
```

The result is an array of `ProviderDescriptor` objects with `id`, `kind`, `name`, and optional `pluginId` fields. Pass the `id` value as the `providerId` parameter in subsequent calls.

To inspect one provider, call `Providers.get`:

```text
call { method: "Providers.get", params: { id: "musicbrainz", kind: "metadata" } }
```

## Reference

For all data types returned by `describe_type`, see [types.md](references/types.md).
