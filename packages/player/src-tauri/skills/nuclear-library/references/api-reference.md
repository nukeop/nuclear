# Nuclear Library API Reference

This file lists all methods in the `Playlists` and `Favorites` domains. Call `describe_type` to get the fields of any data type.

## Playlists

Create, edit, import, and delete playlists and folders. A folder can contain only playlists. A folder cannot contain other folders.

| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `Playlists.getIndex` | (none) | `PlaylistIndexEntry[]` | Get a flat list of all playlists with summary fields. The list also contains playlists in folders. |
| `Playlists.getIndexTree` | (none) | `(PlaylistIndexEntry \| PlaylistFolder)[]` | Get the playlists and folders in display order. Each folder contains its playlists. |
| `Playlists.getPlaylist` | `id: string` | `Playlist \| null` | Get a playlist with all its items by ID. |
| `Playlists.createPlaylist` | `name: string` | `string` | Create a new empty playlist. Returns the playlist ID. |
| `Playlists.deletePlaylist` | `id: string` | `void` | Delete a playlist by ID. |
| `Playlists.addTracks` | `playlistId: string, tracks: Track[]` | `PlaylistItem[]` | Add tracks to a playlist. Returns the created playlist items. |
| `Playlists.removeTracks` | `playlistId: string, itemIds: string[]` | `void` | Remove items from a playlist by their item IDs. |
| `Playlists.reorderTracks` | `playlistId: string, from: number, to: number` | `void` | Move a track in a playlist from one index to a different index. |
| `Playlists.importPlaylist` | `playlist: Playlist` | `string` | Import a full playlist object. Returns the new playlist ID. |
| `Playlists.saveQueueAsPlaylist` | `name: string, folderId?: string` | `string` | Save the current queue as a new playlist. Pass `folderId` to put it in a folder. Returns the playlist ID. |
| `Playlists.createFolder` | `name: string` | `string` | Create an empty folder at the end of the top level. Returns the folder ID. |
| `Playlists.renameFolder` | `id: string, name: string` | `void` | Rename a folder. |
| `Playlists.deleteFolder` | `id: string` | `void` | Delete a folder. The playlists in the folder move to the position of the folder. |
| `Playlists.movePlaylistToFolder` | `playlistId: string, folderId?: string` | `void` | Move a playlist to the end of a folder. Omit `folderId` to move it to the end of the top level. |

## Favorites

Add, remove, list, and check favorite tracks, albums, and artists.

| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `Favorites.getTracks` | (none) | `FavoriteEntry<Track>[]` | Get all favorite tracks. |
| `Favorites.getAlbums` | (none) | `FavoriteEntry<AlbumRef>[]` | Get all favorite albums. |
| `Favorites.getArtists` | (none) | `FavoriteEntry<ArtistRef>[]` | Get all favorite artists. |
| `Favorites.addTrack` | `track: Track` | `void` | Add a track to favorites. |
| `Favorites.removeTrack` | `source: ProviderRef` | `void` | Remove a track from favorites by its provider reference. |
| `Favorites.isTrackFavorite` | `source: ProviderRef` | `boolean` | Check if a track is in favorites. |
| `Favorites.addAlbum` | `ref: AlbumRef` | `void` | Add an album to favorites. |
| `Favorites.removeAlbum` | `source: ProviderRef` | `void` | Remove an album from favorites by its provider reference. |
| `Favorites.isAlbumFavorite` | `source: ProviderRef` | `boolean` | Check if an album is in favorites. |
| `Favorites.addArtist` | `ref: ArtistRef` | `void` | Add an artist to favorites. |
| `Favorites.removeArtist` | `source: ProviderRef` | `void` | Remove an artist from favorites by its provider reference. |
| `Favorites.isArtistFavorite` | `source: ProviderRef` | `boolean` | Check if an artist is in favorites. |
