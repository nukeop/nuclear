---
name: nuclear-history
description: Read listening history and stats in Nuclear through MCP tools. Use this skill when a user asks what they have been listening to, wants recent plays, top artists, albums, or tracks, or wants to build a playlist from their listening history.
---

# Listening history and stats

The `nuclear` skill explains the four MCP tools and discovery workflow. Call `describe_type` to inspect any parameter type or return type.

## Picking a method

- **`History.getSummary`**: Use first for general questions ("what have I been listening to?"). Returns plain text with total listening time and numbered top artists, albums, and tracks.
- **`History.getEntries`**: Paged plays (newest first) with flat metadata fields (`title`, `artists`, `albumTitle`, `provider`, `providerId`, `startedAt`, `msPlayed`); missing fields are `null`.
- **`History.getTopArtists` / `History.getTopAlbums` / `History.getTopTracks`**: Top lists for a range `{ from, to }` matched by play start time. One day is `86400000` ms; use `from: 0` for all time.

## Recipes

### Summarize listening

Valid periods are `"week"` (7d), `"month"` (30d), `"year"` (365d), and `"all"` (from the start of history). `limit` defaults to `10`.

```json
call { "method": "History.getSummary", "params": { "period": "month", "limit": 5 } }
```

### Recent plays

```json
call { "method": "History.getEntries", "params": { "page": { "limit": 20, "offset": 0 } } }
```

### Make a playlist from history

History results contain flat metadata rather than playable `Track` objects, so resolve each item with `Metadata.search` before calling `Playlists.addTracks` or `Queue.addToQueue`:

```json
call { "method": "History.getTopTracks", "params": { "range": { "from": 1767225600000, "to": 1769903999999 }, "limit": 10 } }
call { "method": "Metadata.search", "params": { "params": { "query": "Example Band Sample Song", "types": ["tracks"], "limit": 5 } } }
call { "method": "Playlists.createPlaylist", "params": { "name": "Top Picks" } }
call { "method": "Playlists.addTracks", "params": { "playlistId": "<playlist-id>", "tracks": ["<matched Track objects>"] } }
```

## Reference

For all `History` methods, see [api-reference.md](references/api-reference.md).
