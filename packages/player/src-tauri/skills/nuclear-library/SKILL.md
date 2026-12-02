---
name: nuclear-library
description: Create, edit, and organize playlists and folders, and manage favorite tracks, albums, and artists in Nuclear through MCP tools. Use this skill when a user tells you to create or update a playlist, save the queue as a playlist, organize playlist folders, or add, remove, or list favorites.
---

# Playlists and Favorites

The `nuclear` skill explains the four MCP tools and the discovery workflow. Call `describe_type` to get the fields of any data type.

## Playlists

Use `Playlists` methods to list, read, create, edit, import, and delete playlists.

```
call { method: "Playlists.getIndex" }
call { method: "Playlists.getPlaylist", params: { id: "playlist-id" } }
call { method: "Playlists.createPlaylist", params: { name: "My Playlist" } }
call {
  method: "Playlists.addTracks",
  params: { playlistId: "playlist-id", tracks: [...] }
}
call {
  method: "Playlists.removeTracks",
  params: { playlistId: "playlist-id", itemIds: ["item-1", "item-2"] }
}
```

- `Playlists.createPlaylist` returns the ID of the new playlist as a string.
- `Playlists.addTracks` returns the created `PlaylistItem[]` objects.
- `Playlists.removeTracks` takes playlist item IDs from `PlaylistItem.id`, not track IDs.
- `Playlists.reorderTracks` moves one track from index `from` to index `to`.
- `Playlists.importPlaylist` imports a full `Playlist` object and returns the new playlist ID.

To save the current queue as a playlist, call `Playlists.saveQueueAsPlaylist`:

```
call { method: "Playlists.saveQueueAsPlaylist", params: { name: "Queue Snapshot" } }
```

## Playlist folders

Use folder methods in `Playlists` to organize playlists into folders. A folder can contain only playlists. A folder cannot contain other folders.

```
call { method: "Playlists.getIndexTree" }
call { method: "Playlists.createFolder", params: { name: "Workouts" } }
call {
  method: "Playlists.movePlaylistToFolder",
  params: { playlistId: "playlist-id", folderId: "folder-id" }
}
call {
  method: "Playlists.saveQueueAsPlaylist",
  params: { name: "Cardio", folderId: "folder-id" }
}
```

- `Playlists.getIndexTree` returns the top level of the index in display order. Each item has `kind: "playlist"` or `kind: "folder"`.
- Each `PlaylistFolder` has its playlists in the `playlists` field.
- `Playlists.getIndex` returns a flat list of all playlists. The list also contains playlists in folders.
- `Playlists.createFolder` creates an empty folder at the end of the top level and returns the folder ID.
- `Playlists.renameFolder` changes the name of a folder by ID.
- To move a playlist to the end of the top level, call `Playlists.movePlaylistToFolder` without `folderId`.
- `Playlists.deleteFolder` does not delete the playlists in the folder. The playlists move to the position of the folder.
- If a folder ID or a playlist ID does not exist, the folder methods return an error.

## Favorites

Use `Favorites` methods to list, add, remove, and check favorite tracks, albums, and artists.

```
call { method: "Favorites.getTracks" }
call { method: "Favorites.addTrack", params: { track: <track object> } }
call {
  method: "Favorites.removeTrack",
  params: { source: { provider: "provider-id", id: "track-id" } }
}
call {
  method: "Favorites.isTrackFavorite",
  params: { source: { provider: "provider-id", id: "track-id" } }
}
```

- `Favorites.getTracks`, `Favorites.getAlbums`, and `Favorites.getArtists` return `FavoriteEntry[]` objects with `ref` and `addedAtIso` fields.
- Use `Favorites.addAlbum`, `Favorites.removeAlbum`, and `Favorites.isAlbumFavorite` for albums.
- Use `Favorites.addArtist`, `Favorites.removeArtist`, and `Favorites.isArtistFavorite` for artists.
- To remove or check a track, album, or artist, pass its `ProviderRef` in `source`.

## Reference

For the full list of methods in `Playlists` and `Favorites`, refer to [api-reference.md](references/api-reference.md).
