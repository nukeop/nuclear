# Nuclear History API Reference

Read-only methods in the `History` domain. Call `describe_type` to inspect any type.

| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `History.getSummary` | `period: "week" \| "month" \| "year" \| "all"`, `limit?: number` | `string` | Plain-text listening summary for a rolling period ending now (7d, 30d, 365d, or all time), default `limit` 10. |
| `History.getEntries` | `page: HistoryPageRequest` | `HistoryPage` | Page of recorded plays, newest first, with `total` across the entire history. |
| `History.getTopArtists` | `range: HistoryTimeRange`, `limit: number` | `TopArtist[]` | Up to `limit` top artists by `msPlayed` descending (then `name` ascending) in the range; credits every artist on multi-artist tracks. |
| `History.getTopAlbums` | `range: HistoryTimeRange`, `limit: number` | `TopAlbum[]` | Up to `limit` top albums by `msPlayed` descending (then `title` ascending) in the range; excludes tracks without an album title. |
| `History.getTopTracks` | `range: HistoryTimeRange`, `limit: number` | `TopTrack[]` | Up to `limit` top tracks by `msPlayed` descending (then `title` ascending) in the range. |
