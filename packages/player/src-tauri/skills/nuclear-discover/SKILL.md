---
name: nuclear-discover
description: Search for music, fetch artist and album details, browse trending content, and get track lyrics in Nuclear through MCP tools. Use this skill when a user asks to search for music, find tracks, artists, albums, or playlists, inspect an artist bio or discography, get album tracks, browse charts or new releases, or fetch lyrics. Trigger phrases include "search", "find music", "artist bio", "discography", "album tracks", "top tracks", "new releases", "trending", "lyrics".
---

# Discover music and lyrics

The `nuclear` skill explains the four MCP tools, the discovery workflow, and how to find providers. Call `describe_type` to inspect any parameter type or return type.

## Recipes

### Search for music

Call `Metadata.search` with a `SearchParams` object. Pass `providerId` to query one metadata provider. Omit `providerId` to use the default provider.

```json
call {
  "method": "Metadata.search",
  "params": {
    "params": { "query": "Radiohead Creep", "types": ["tracks"] },
    "providerId": "some-metadata-provider"
  }
}
```

The `types` field filters by `"artists"`, `"albums"`, `"tracks"`, or `"playlists"`. The result is a `SearchResults` object with arrays for each category.

To find available metadata providers, call `Providers.list` with `kind: "metadata"`.

### Inspect an artist or album

Use the artist ID or album ID from `Metadata.search` or `Dashboard` results to fetch more details.

- Call `Metadata.fetchArtistBio` to get the biography, tags, and tour status of an artist.
- Call `Metadata.fetchArtistSocialStats` to get follower and track counts.
- Call `Metadata.fetchArtistAlbums` to get the album discography.
- Call `Metadata.fetchArtistTopTracks` to get the most popular tracks.
- Call `Metadata.fetchArtistPlaylists` to get playlists associated with the artist.
- Call `Metadata.fetchArtistRelatedArtists` to get similar artists.
- Call `Metadata.fetchAlbumDetails` to get the full album metadata and track listing.

```json
call {
  "method": "Metadata.fetchAlbumDetails",
  "params": {
    "albumId": "album-id",
    "providerId": "some-metadata-provider"
  }
}
```

### Browse dashboard and trending content

Call `Dashboard` methods to fetch charts, editorial playlists, and new releases.

```json
call { "method": "Dashboard.fetchTopTracks" }
call { "method": "Dashboard.fetchTopArtists" }
call { "method": "Dashboard.fetchTopAlbums" }
call { "method": "Dashboard.fetchEditorialPlaylists" }
call { "method": "Dashboard.fetchNewReleases" }
```

All `Dashboard` methods accept an optional `providerId` parameter. Each method returns `AttributedResult[]`. Each `AttributedResult` object contains `providerId`, `providerName`, and `items`.

To find available dashboard providers, call `Providers.list` with `kind: "dashboard"`.

### Get track lyrics

Pass a `Track` object to `Lyrics.getLyricsForTrack`. You can get the current track from `Queue.getCurrentItem` or from `Metadata.search`.

```json
call { "method": "Queue.getCurrentItem" }
call {
  "method": "Lyrics.getLyricsForTrack",
  "params": { "track": "<track object>" }
}
```

Without `providerId`, `Lyrics.getLyricsForTrack` queries all lyrics providers. It returns `AttributedLyrics[]` ranked by type: `"wordSynced"`, `"lineSynced"`, `"plain"`, `"instrumental"`.

Pass `providerId` to query only one lyrics provider. To find available lyrics providers, call `Providers.list` with `kind: "lyrics"`.

## Reference

For all methods in the `Metadata`, `Dashboard`, and `Lyrics` domains, see [api-reference.md](references/api-reference.md).
