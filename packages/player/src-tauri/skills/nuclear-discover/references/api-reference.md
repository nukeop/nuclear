# Nuclear Discover API Reference

This file lists the methods in the `Metadata`, `Dashboard`, and `Lyrics` domains. Call `describe_type` to inspect any parameter type or return type.

## Metadata

Search for music and fetch artist, album, and track metadata.

| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `Metadata.search` | `params: SearchParams`, `providerId?: string` | `SearchResults` | Search for artists, albums, tracks, and playlists |
| `Metadata.fetchArtistBio` | `artistId: string`, `providerId?: string` | `ArtistBio` | Fetch the biography and tags of an artist |
| `Metadata.fetchArtistSocialStats` | `artistId: string`, `providerId?: string` | `ArtistSocialStats` | Fetch the social media and platform statistics of an artist |
| `Metadata.fetchArtistAlbums` | `artistId: string`, `providerId?: string` | `AlbumRef[]` | Fetch the album discography of an artist |
| `Metadata.fetchArtistTopTracks` | `artistId: string`, `providerId?: string` | `TrackRef[]` | Fetch the most popular tracks of an artist |
| `Metadata.fetchArtistPlaylists` | `artistId: string`, `providerId?: string` | `PlaylistRef[]` | Fetch playlists associated with an artist |
| `Metadata.fetchArtistRelatedArtists` | `artistId: string`, `providerId?: string` | `ArtistRef[]` | Fetch artists similar to the given artist |
| `Metadata.fetchAlbumDetails` | `albumId: string`, `providerId?: string` | `Album` | Fetch full album details and track listing |

## Dashboard

Fetch trending and editorial content from music providers.

| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `Dashboard.fetchTopTracks` | `providerId?: string` | `AttributedResult<Track>[]` | Fetch top or trending tracks, optionally from a specific provider |
| `Dashboard.fetchTopArtists` | `providerId?: string` | `AttributedResult<ArtistRef>[]` | Fetch top or trending artists, optionally from a specific provider |
| `Dashboard.fetchTopAlbums` | `providerId?: string` | `AttributedResult<AlbumRef>[]` | Fetch top or trending albums, optionally from a specific provider |
| `Dashboard.fetchEditorialPlaylists` | `providerId?: string` | `AttributedResult<PlaylistRef>[]` | Fetch editorial or curated playlists, optionally from a specific provider |
| `Dashboard.fetchNewReleases` | `providerId?: string` | `AttributedResult<AlbumRef>[]` | Fetch new album releases, optionally from a specific provider |

## Lyrics

Fetch lyrics for tracks from lyrics providers.

| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `Lyrics.getLyricsForTrack` | `track: Track`, `providerId?: string` | `AttributedLyrics[]` | Fetch the lyrics of a track. Without `providerId`, queries all lyrics providers and ranks results by type (`wordSynced`, `lineSynced`, `plain`, `instrumental`). With `providerId`, queries only that provider |
