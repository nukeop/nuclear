use serde_json::{json, Value};

pub fn list_methods(domain: &str) -> Result<Value, String> {
    let result = match domain {
        "Queue" => json!({
            "domain": "Queue",
            "description": "Manage the playback queue — add, remove, reorder tracks and control navigation.",
            "methods": [
                "getQueue",
                "getCurrentItem",
                "addToQueue",
                "addNext",
                "addAt",
                "removeByIds",
                "removeByIndices",
                "clearQueue",
                "reorder",
                "goToNext",
                "goToPrevious",
                "goToIndex",
                "goToId",
                "updateItemState"
            ]
        }),
        "Playback" => json!({
            "domain": "Playback",
            "description": "Control audio playback state, transport, and seeking.",
            "methods": [
                "getState",
                "play",
                "pause",
                "stop",
                "toggle",
                "seekTo",
                "getVolume",
                "setVolume",
                "isMuted",
                "setMuted",
                "isShuffleEnabled",
                "setShuffleEnabled",
                "getRepeatMode",
                "setRepeatMode"
            ]
        }),
        "Metadata" => json!({
            "domain": "Metadata",
            "description": "Search for music and fetch artist, album, and track metadata.",
            "methods": [
                "search",
                "fetchArtistBio",
                "fetchArtistSocialStats",
                "fetchArtistAlbums",
                "fetchArtistTopTracks",
                "fetchArtistPlaylists",
                "fetchArtistRelatedArtists",
                "fetchAlbumDetails"
            ]
        }),
        "Favorites" => json!({
            "domain": "Favorites",
            "description": "Manage favorite tracks, albums, and artists.",
            "methods": [
                "getTracks",
                "getAlbums",
                "getArtists",
                "addTrack",
                "removeTrack",
                "isTrackFavorite",
                "addAlbum",
                "removeAlbum",
                "isAlbumFavorite",
                "addArtist",
                "removeArtist",
                "isArtistFavorite"
            ]
        }),
        "Playlists" => json!({
            "domain": "Playlists",
            "description": "Create, edit, import, and manage playlists and folders.",
            "methods": [
                "getIndex",
                "getPlaylist",
                "createPlaylist",
                "deletePlaylist",
                "addTracks",
                "removeTracks",
                "reorderTracks",
                "importPlaylist",
                "saveQueueAsPlaylist",
                "getIndexTree",
                "createFolder",
                "renameFolder",
                "deleteFolder",
                "movePlaylistToFolder"
            ]
        }),
        "Dashboard" => json!({
            "domain": "Dashboard",
            "description": "Fetch trending and editorial content from music providers.",
            "methods": [
                "fetchTopTracks",
                "fetchTopArtists",
                "fetchTopAlbums",
                "fetchEditorialPlaylists",
                "fetchNewReleases"
            ]
        }),
        "Providers" => json!({
            "domain": "Providers",
            "description": "Query registered music providers (metadata, streaming, dashboard, etc.).",
            "methods": [
                "list",
                "get"
            ]
        }),
        "Lyrics" => json!({
            "domain": "Lyrics",
            "description": "Fetch lyrics for tracks from lyrics providers.",
            "methods": [
                "getLyricsForTrack"
            ]
        }),
        "Navigation" => json!({
            "domain": "Navigation",
            "description": "Navigate the player UI like the browser history API: open a page, go back and forward, read the current location.",
            "methods": [
                "navigate",
                "back",
                "forward",
                "current"
            ]
        }),
        "Views" => json!({
            "domain": "Views",
            "description": "Adds views to the left sidebar of the player.",
            "methods": [
                "register",
                "unregister"
            ]
        }),
        "Windows" => json!({
            "domain": "Windows",
            "description": "Registers React components, opens windows that show them, sends messages to the windows, and closes them.",
            "methods": [
                "register",
                "open",
                "send",
                "close"
            ]
        }),
        "History" => json!({
            "domain": "History",
            "description": "Access the listening history and stats. Get a plain-text summary (getSummary), paged plays, and top artists, albums, and tracks.",
            "methods": [
                "getEntries",
                "getTopArtists",
                "getTopAlbums",
                "getTopTracks",
                "getSummary"
            ]
        }),
        _ => {
            return Err(format!(
                "Unknown domain: '{domain}'. Available domains: Queue, Playback, Metadata, Favorites, Playlists, Dashboard, Providers, Lyrics, Navigation, Views, Windows, History."
            ))
        }
    };

    Ok(result)
}

pub fn method_details(domain: &str, method: &str) -> Result<Value, String> {
    let result = match (domain, method) {
        ("Queue", "getQueue") => json!({
            "domain": "Queue",
            "method": "getQueue",
            "description": "Get the current queue state: the items, the current item, and the play order.",
            "params": [],
            "returns": "Queue"
        }),
        ("Queue", "getCurrentItem") => json!({
            "domain": "Queue",
            "method": "getCurrentItem",
            "description": "Get the currently playing queue item.",
            "params": [],
            "returns": "QueueItem | undefined"
        }),
        ("Queue", "addToQueue") => json!({
            "domain": "Queue",
            "method": "addToQueue",
            "description": "Add tracks to the end of the queue.",
            "params": [{ "name": "tracks", "type": "Track[]" }],
            "returns": "void"
        }),
        ("Queue", "addNext") => json!({
            "domain": "Queue",
            "method": "addNext",
            "description": "Insert tracks immediately after the current item.",
            "params": [{ "name": "tracks", "type": "Track[]" }],
            "returns": "void"
        }),
        ("Queue", "addAt") => json!({
            "domain": "Queue",
            "method": "addAt",
            "description": "Insert tracks at a specific position.",
            "params": [
                { "name": "tracks", "type": "Track[]" },
                { "name": "index", "type": "number" }
            ],
            "returns": "void"
        }),
        ("Queue", "removeByIds") => json!({
            "domain": "Queue",
            "method": "removeByIds",
            "description": "Remove items from the queue by their IDs.",
            "params": [{ "name": "ids", "type": "string[]" }],
            "returns": "void"
        }),
        ("Queue", "removeByIndices") => json!({
            "domain": "Queue",
            "method": "removeByIndices",
            "description": "Remove items from the queue by their indices.",
            "params": [{ "name": "indices", "type": "number[]" }],
            "returns": "void"
        }),
        ("Queue", "clearQueue") => json!({
            "domain": "Queue",
            "method": "clearQueue",
            "description": "Remove all items from the queue.",
            "params": [],
            "returns": "void"
        }),
        ("Queue", "reorder") => json!({
            "domain": "Queue",
            "method": "reorder",
            "description": "Move a queue item from one position to another.",
            "params": [
                { "name": "fromIndex", "type": "number" },
                { "name": "toIndex", "type": "number" }
            ],
            "returns": "void"
        }),
        ("Queue", "goToNext") => json!({
            "domain": "Queue",
            "method": "goToNext",
            "description": "Skip to the next item.",
            "params": [],
            "returns": "void"
        }),
        ("Queue", "goToPrevious") => json!({
            "domain": "Queue",
            "method": "goToPrevious",
            "description": "Go back to the previous item.",
            "params": [],
            "returns": "void"
        }),
        ("Queue", "goToIndex") => json!({
            "domain": "Queue",
            "method": "goToIndex",
            "description": "Jump to a specific position in the queue.",
            "params": [{ "name": "index", "type": "number" }],
            "returns": "void"
        }),
        ("Queue", "goToId") => json!({
            "domain": "Queue",
            "method": "goToId",
            "description": "Jump to a specific queue item by its ID.",
            "params": [{ "name": "id", "type": "string" }],
            "returns": "void"
        }),
        ("Queue", "updateItemState") => json!({
            "domain": "Queue",
            "method": "updateItemState",
            "description": "Update the loading status of a queue item.",
            "params": [
                { "name": "id", "type": "string" },
                { "name": "updates", "type": "QueueItemStateUpdate" }
            ],
            "returns": "void"
        }),

        ("Playback", "getState") => json!({
            "domain": "Playback",
            "method": "getState",
            "description": "Get the current playback state (status, seek position, duration).",
            "params": [],
            "returns": "PlaybackState"
        }),
        ("Playback", "play") => json!({
            "domain": "Playback",
            "method": "play",
            "description": "Start or resume playback.",
            "params": [],
            "returns": "void"
        }),
        ("Playback", "pause") => json!({
            "domain": "Playback",
            "method": "pause",
            "description": "Pause playback.",
            "params": [],
            "returns": "void"
        }),
        ("Playback", "stop") => json!({
            "domain": "Playback",
            "method": "stop",
            "description": "Stop playback and reset position.",
            "params": [],
            "returns": "void"
        }),
        ("Playback", "toggle") => json!({
            "domain": "Playback",
            "method": "toggle",
            "description": "Toggle between play and pause.",
            "params": [],
            "returns": "void"
        }),
        ("Playback", "seekTo") => json!({
            "domain": "Playback",
            "method": "seekTo",
            "description": "Seek to a position in seconds.",
            "params": [{ "name": "seconds", "type": "number" }],
            "returns": "void"
        }),
        ("Playback", "getVolume") => json!({
            "domain": "Playback",
            "method": "getVolume",
            "description": "Get the current volume level (0 to 1).",
            "params": [],
            "returns": "number"
        }),
        ("Playback", "setVolume") => json!({
            "domain": "Playback",
            "method": "setVolume",
            "description": "Set the volume level (0 to 1, where 0 is silent and 1 is full volume).",
            "params": [{ "name": "volume", "type": "number" }],
            "returns": "void"
        }),
        ("Playback", "isMuted") => json!({
            "domain": "Playback",
            "method": "isMuted",
            "description": "Check whether audio output is muted.",
            "params": [],
            "returns": "boolean"
        }),
        ("Playback", "setMuted") => json!({
            "domain": "Playback",
            "method": "setMuted",
            "description": "Mute or unmute audio.",
            "params": [{ "name": "muted", "type": "boolean" }],
            "returns": "void"
        }),
        ("Playback", "isShuffleEnabled") => json!({
            "domain": "Playback",
            "method": "isShuffleEnabled",
            "description": "Check whether shuffle is enabled.",
            "params": [],
            "returns": "boolean"
        }),
        ("Playback", "setShuffleEnabled") => json!({
            "domain": "Playback",
            "method": "setShuffleEnabled",
            "description": "Enable or disable shuffle.",
            "params": [{ "name": "enabled", "type": "boolean" }],
            "returns": "void"
        }),
        ("Playback", "getRepeatMode") => json!({
            "domain": "Playback",
            "method": "getRepeatMode",
            "description": "Get the current repeat mode: \"off\" (no repeat), \"all\" (repeat entire queue), or \"one\" (repeat current track).",
            "params": [],
            "returns": "\"off\" | \"all\" | \"one\""
        }),
        ("Playback", "setRepeatMode") => json!({
            "domain": "Playback",
            "method": "setRepeatMode",
            "description": "Set the repeat mode: \"off\" (no repeat), \"all\" (repeat entire queue), or \"one\" (repeat current track).",
            "params": [{ "name": "mode", "type": "\"off\" | \"all\" | \"one\"" }],
            "returns": "void"
        }),

        ("Metadata", "search") => json!({
            "domain": "Metadata",
            "method": "search",
            "description": "Search for artists, albums, tracks, and playlists.",
            "params": [
                { "name": "params", "type": "SearchParams" },
                { "name": "providerId", "type": "string?" }
            ],
            "returns": "SearchResults"
        }),
        ("Metadata", "fetchArtistBio") => json!({
            "domain": "Metadata",
            "method": "fetchArtistBio",
            "description": "Fetch an artist's biography and tags.",
            "params": [
                { "name": "artistId", "type": "string" },
                { "name": "providerId", "type": "string?" }
            ],
            "returns": "ArtistBio"
        }),
        ("Metadata", "fetchArtistSocialStats") => json!({
            "domain": "Metadata",
            "method": "fetchArtistSocialStats",
            "description": "Fetch an artist's social media stats (followers, track count, etc.).",
            "params": [
                { "name": "artistId", "type": "string" },
                { "name": "providerId", "type": "string?" }
            ],
            "returns": "ArtistSocialStats"
        }),
        ("Metadata", "fetchArtistAlbums") => json!({
            "domain": "Metadata",
            "method": "fetchArtistAlbums",
            "description": "Fetch an artist's album discography.",
            "params": [
                { "name": "artistId", "type": "string" },
                { "name": "providerId", "type": "string?" }
            ],
            "returns": "AlbumRef[]"
        }),
        ("Metadata", "fetchArtistTopTracks") => json!({
            "domain": "Metadata",
            "method": "fetchArtistTopTracks",
            "description": "Fetch an artist's most popular tracks.",
            "params": [
                { "name": "artistId", "type": "string" },
                { "name": "providerId", "type": "string?" }
            ],
            "returns": "TrackRef[]"
        }),
        ("Metadata", "fetchArtistPlaylists") => json!({
            "domain": "Metadata",
            "method": "fetchArtistPlaylists",
            "description": "Fetch playlists associated with an artist.",
            "params": [
                { "name": "artistId", "type": "string" },
                { "name": "providerId", "type": "string?" }
            ],
            "returns": "PlaylistRef[]"
        }),
        ("Metadata", "fetchArtistRelatedArtists") => json!({
            "domain": "Metadata",
            "method": "fetchArtistRelatedArtists",
            "description": "Fetch artists similar to the given artist.",
            "params": [
                { "name": "artistId", "type": "string" },
                { "name": "providerId", "type": "string?" }
            ],
            "returns": "ArtistRef[]"
        }),
        ("Metadata", "fetchAlbumDetails") => json!({
            "domain": "Metadata",
            "method": "fetchAlbumDetails",
            "description": "Fetch full album details including track listing.",
            "params": [
                { "name": "albumId", "type": "string" },
                { "name": "providerId", "type": "string?" }
            ],
            "returns": "Album"
        }),

        ("Favorites", "getTracks") => json!({
            "domain": "Favorites",
            "method": "getTracks",
            "description": "Get all favorite tracks.",
            "params": [],
            "returns": "FavoriteEntry<Track>[]"
        }),
        ("Favorites", "getAlbums") => json!({
            "domain": "Favorites",
            "method": "getAlbums",
            "description": "Get all favorite albums.",
            "params": [],
            "returns": "FavoriteEntry<AlbumRef>[]"
        }),
        ("Favorites", "getArtists") => json!({
            "domain": "Favorites",
            "method": "getArtists",
            "description": "Get all favorite artists.",
            "params": [],
            "returns": "FavoriteEntry<ArtistRef>[]"
        }),
        ("Favorites", "addTrack") => json!({
            "domain": "Favorites",
            "method": "addTrack",
            "description": "Add a track to favorites.",
            "params": [{ "name": "track", "type": "Track" }],
            "returns": "void"
        }),
        ("Favorites", "removeTrack") => json!({
            "domain": "Favorites",
            "method": "removeTrack",
            "description": "Remove a track from favorites by its provider reference.",
            "params": [{ "name": "source", "type": "ProviderRef" }],
            "returns": "void"
        }),
        ("Favorites", "isTrackFavorite") => json!({
            "domain": "Favorites",
            "method": "isTrackFavorite",
            "description": "Check if a track is in favorites.",
            "params": [{ "name": "source", "type": "ProviderRef" }],
            "returns": "boolean"
        }),
        ("Favorites", "addAlbum") => json!({
            "domain": "Favorites",
            "method": "addAlbum",
            "description": "Add an album to favorites.",
            "params": [{ "name": "ref", "type": "AlbumRef" }],
            "returns": "void"
        }),
        ("Favorites", "removeAlbum") => json!({
            "domain": "Favorites",
            "method": "removeAlbum",
            "description": "Remove an album from favorites by its provider reference.",
            "params": [{ "name": "source", "type": "ProviderRef" }],
            "returns": "void"
        }),
        ("Favorites", "isAlbumFavorite") => json!({
            "domain": "Favorites",
            "method": "isAlbumFavorite",
            "description": "Check if an album is in favorites.",
            "params": [{ "name": "source", "type": "ProviderRef" }],
            "returns": "boolean"
        }),
        ("Favorites", "addArtist") => json!({
            "domain": "Favorites",
            "method": "addArtist",
            "description": "Add an artist to favorites.",
            "params": [{ "name": "ref", "type": "ArtistRef" }],
            "returns": "void"
        }),
        ("Favorites", "removeArtist") => json!({
            "domain": "Favorites",
            "method": "removeArtist",
            "description": "Remove an artist from favorites by its provider reference.",
            "params": [{ "name": "source", "type": "ProviderRef" }],
            "returns": "void"
        }),
        ("Favorites", "isArtistFavorite") => json!({
            "domain": "Favorites",
            "method": "isArtistFavorite",
            "description": "Check if an artist is in favorites.",
            "params": [{ "name": "source", "type": "ProviderRef" }],
            "returns": "boolean"
        }),

        ("Playlists", "getIndex") => json!({
            "domain": "Playlists",
            "method": "getIndex",
            "description": "Get a flat list of all playlists with summary info, including the playlists inside folders.",
            "params": [],
            "returns": "PlaylistIndexEntry[]"
        }),
        ("Playlists", "getPlaylist") => json!({
            "domain": "Playlists",
            "method": "getPlaylist",
            "description": "Get a playlist by ID with all its items.",
            "params": [{ "name": "id", "type": "string" }],
            "returns": "Playlist | null"
        }),
        ("Playlists", "createPlaylist") => json!({
            "domain": "Playlists",
            "method": "createPlaylist",
            "description": "Create a new empty playlist. Returns the playlist ID.",
            "params": [{ "name": "name", "type": "string" }],
            "returns": "string"
        }),
        ("Playlists", "deletePlaylist") => json!({
            "domain": "Playlists",
            "method": "deletePlaylist",
            "description": "Delete a playlist by ID.",
            "params": [{ "name": "id", "type": "string" }],
            "returns": "void"
        }),
        ("Playlists", "addTracks") => json!({
            "domain": "Playlists",
            "method": "addTracks",
            "description": "Add tracks to a playlist. Returns the created playlist items.",
            "params": [
                { "name": "playlistId", "type": "string" },
                { "name": "tracks", "type": "Track[]" }
            ],
            "returns": "PlaylistItem[]"
        }),
        ("Playlists", "removeTracks") => json!({
            "domain": "Playlists",
            "method": "removeTracks",
            "description": "Remove items from a playlist by their item IDs.",
            "params": [
                { "name": "playlistId", "type": "string" },
                { "name": "itemIds", "type": "string[]" }
            ],
            "returns": "void"
        }),
        ("Playlists", "reorderTracks") => json!({
            "domain": "Playlists",
            "method": "reorderTracks",
            "description": "Move a track within a playlist from one position to another.",
            "params": [
                { "name": "playlistId", "type": "string" },
                { "name": "from", "type": "number" },
                { "name": "to", "type": "number" }
            ],
            "returns": "void"
        }),
        ("Playlists", "importPlaylist") => json!({
            "domain": "Playlists",
            "method": "importPlaylist",
            "description": "Import a full playlist object. Returns the new playlist ID.",
            "params": [{ "name": "playlist", "type": "Playlist" }],
            "returns": "string"
        }),
        ("Playlists", "saveQueueAsPlaylist") => json!({
            "domain": "Playlists",
            "method": "saveQueueAsPlaylist",
            "description": "Save the current queue as a new playlist, optionally inside a folder. Returns the playlist ID.",
            "params": [
                { "name": "name", "type": "string" },
                { "name": "folderId", "type": "string?" }
            ],
            "returns": "string"
        }),
        ("Playlists", "getIndexTree") => json!({
            "domain": "Playlists",
            "method": "getIndexTree",
            "description": "Get the playlists and folders in their display order. Each folder contains its playlists.",
            "params": [],
            "returns": "(PlaylistIndexEntry | PlaylistFolder)[]"
        }),
        ("Playlists", "createFolder") => json!({
            "domain": "Playlists",
            "method": "createFolder",
            "description": "Create an empty folder at the end of the top level. Returns the folder ID.",
            "params": [{ "name": "name", "type": "string" }],
            "returns": "string"
        }),
        ("Playlists", "renameFolder") => json!({
            "domain": "Playlists",
            "method": "renameFolder",
            "description": "Rename a folder.",
            "params": [
                { "name": "id", "type": "string" },
                { "name": "name", "type": "string" }
            ],
            "returns": "void"
        }),
        ("Playlists", "deleteFolder") => json!({
            "domain": "Playlists",
            "method": "deleteFolder",
            "description": "Delete a folder. Its playlists are not deleted. They move to the position of the folder.",
            "params": [{ "name": "id", "type": "string" }],
            "returns": "void"
        }),
        ("Playlists", "movePlaylistToFolder") => json!({
            "domain": "Playlists",
            "method": "movePlaylistToFolder",
            "description": "Move a playlist to the end of a folder. If there is no folder ID, move it to the end of the top level.",
            "params": [
                { "name": "playlistId", "type": "string" },
                { "name": "folderId", "type": "string?" }
            ],
            "returns": "void"
        }),

        ("Dashboard", "fetchTopTracks") => json!({
            "domain": "Dashboard",
            "method": "fetchTopTracks",
            "description": "Fetch top/trending tracks, optionally from a specific provider.",
            "params": [{ "name": "providerId", "type": "string?" }],
            "returns": "AttributedResult<Track>[]"
        }),
        ("Dashboard", "fetchTopArtists") => json!({
            "domain": "Dashboard",
            "method": "fetchTopArtists",
            "description": "Fetch top/trending artists, optionally from a specific provider.",
            "params": [{ "name": "providerId", "type": "string?" }],
            "returns": "AttributedResult<ArtistRef>[]"
        }),
        ("Dashboard", "fetchTopAlbums") => json!({
            "domain": "Dashboard",
            "method": "fetchTopAlbums",
            "description": "Fetch top/trending albums, optionally from a specific provider.",
            "params": [{ "name": "providerId", "type": "string?" }],
            "returns": "AttributedResult<AlbumRef>[]"
        }),
        ("Dashboard", "fetchEditorialPlaylists") => json!({
            "domain": "Dashboard",
            "method": "fetchEditorialPlaylists",
            "description": "Fetch editorial/curated playlists, optionally from a specific provider.",
            "params": [{ "name": "providerId", "type": "string?" }],
            "returns": "AttributedResult<PlaylistRef>[]"
        }),
        ("Dashboard", "fetchNewReleases") => json!({
            "domain": "Dashboard",
            "method": "fetchNewReleases",
            "description": "Fetch new album releases, optionally from a specific provider.",
            "params": [{ "name": "providerId", "type": "string?" }],
            "returns": "AttributedResult<AlbumRef>[]"
        }),

        ("Lyrics", "getLyricsForTrack") => json!({
            "domain": "Lyrics",
            "method": "getLyricsForTrack",
            "description": "Fetch lyrics for a track. Without a provider ID, asks all lyrics providers and returns the results ranked by type: word-synced, line-synced, plain, instrumental. With a provider ID, asks only that provider.",
            "params": [
                { "name": "track", "type": "Track" },
                { "name": "providerId", "type": "string?" }
            ],
            "returns": "AttributedLyrics[]"
        }),

        ("Providers", "list") => json!({
            "domain": "Providers",
            "method": "list",
            "description": "List all registered providers, optionally filtered by kind (metadata, streaming, lyrics, dashboard).",
            "params": [{ "name": "kind", "type": "string?" }],
            "returns": "ProviderDescriptor[]"
        }),
        ("Providers", "get") => json!({
            "domain": "Providers",
            "method": "get",
            "description": "Get a specific provider by ID and kind.",
            "params": [
                { "name": "id", "type": "string" },
                { "name": "kind", "type": "string" }
            ],
            "returns": "ProviderDescriptor | undefined"
        }),

        ("Navigation", "navigate") => json!({
            "domain": "Navigation",
            "method": "navigate",
            "description": "Open the page at a player route path, for example /dashboard, /search?q=radiohead, /artist/<providerId>/<artistId>, /album/<providerId>/<albumId>, /playlists/<playlistId>, /favorites/tracks, /history, /lyrics.",
            "params": [{ "name": "path", "type": "string" }],
            "returns": "void"
        }),
        ("Navigation", "back") => json!({
            "domain": "Navigation",
            "method": "back",
            "description": "Go back one page in the navigation history.",
            "params": [],
            "returns": "void"
        }),
        ("Navigation", "forward") => json!({
            "domain": "Navigation",
            "method": "forward",
            "description": "Go forward one page in the navigation history.",
            "params": [],
            "returns": "void"
        }),
        ("Navigation", "current") => json!({
            "domain": "Navigation",
            "method": "current",
            "description": "Get the location of the page the user is looking at.",
            "params": [],
            "returns": "NavigationLocation"
        }),

        ("Views", "register") => json!({
            "domain": "Views",
            "method": "register",
            "description": "Adds a view to the left sidebar. To replace a view, call register again with the same id. The view opens at /plugin/bridge/<viewId>. source is one TSX module. Set export on a route to the name of the export to show there. If export is not set, the default export shows. The props of each component are { params, api }. The module can import only react, @nuclearplayer/ui, and @nuclearplayer/plugin-sdk.",
            "params": [{ "name": "view", "type": "RawViewDefinition" }],
            "returns": "void"
        }),
        ("Views", "unregister") => json!({
            "domain": "Views",
            "method": "unregister",
            "description": "Removes the view with this id. If the view is open, the dashboard opens.",
            "params": [{ "name": "id", "type": "string" }],
            "returns": "void"
        }),

        ("Windows", "register") => json!({
            "domain": "Windows",
            "method": "register",
            "description": "Registers a React component for windows with this id. To replace the component, call register again with the same id. source is one TSX module. The default export of the module is the component. The props of the component are { windowId, params, currentWindow, api }. The params prop is the value passed to open. The api prop is the same API that views receive. To receive the messages from Windows.send, call currentWindow.listen(listener). It returns a function that stops the listener. To close the window from the component, call currentWindow.close(). The module can import only react, @nuclearplayer/ui, and @nuclearplayer/plugin-sdk.",
            "params": [
                { "name": "windowId", "type": "string" },
                { "name": "source", "type": "WindowComponentSource" }
            ],
            "returns": "void"
        }),
        ("Windows", "open") => json!({
            "domain": "Windows",
            "method": "open",
            "description": "Opens a window that shows the component registered for this id. Use request to set window options and params for the component. If a window with this id is open, nothing changes.",
            "params": [
                { "name": "windowId", "type": "string" },
                { "name": "request", "type": "OpenWindowRequest" }
            ],
            "returns": "void"
        }),
        ("Windows", "send") => json!({
            "domain": "Windows",
            "method": "send",
            "description": "Sends a message to the open window with this id. The component receives the message through currentWindow.listen. The message can be any JSON value. If no window with this id is open, send gives an error.",
            "params": [
                { "name": "windowId", "type": "string" },
                { "name": "message", "type": "any" }
            ],
            "returns": "void"
        }),
        ("Windows", "close") => json!({
            "domain": "Windows",
            "method": "close",
            "description": "Closes the open window with this id. If no window with this id is open, nothing changes.",
            "params": [{ "name": "windowId", "type": "string" }],
            "returns": "void"
        }),

        ("History", "getEntries") => json!({
            "domain": "History",
            "method": "getEntries",
            "description": "Get a page of recorded plays (newest first) with the total play count.",
            "params": [{ "name": "page", "type": "HistoryPageRequest" }],
            "returns": "HistoryPage"
        }),
        ("History", "getTopArtists") => json!({
            "domain": "History",
            "method": "getTopArtists",
            "description": "Get up to limit top artists by listening time (msPlayed descending, then name ascending) in the range.",
            "params": [
                { "name": "range", "type": "HistoryTimeRange" },
                { "name": "limit", "type": "number" }
            ],
            "returns": "TopArtist[]"
        }),
        ("History", "getTopAlbums") => json!({
            "domain": "History",
            "method": "getTopAlbums",
            "description": "Get up to limit top albums by listening time (msPlayed descending, then title ascending) in the range, grouped by title and primary artist and excluding tracks without an album title.",
            "params": [
                { "name": "range", "type": "HistoryTimeRange" },
                { "name": "limit", "type": "number" }
            ],
            "returns": "TopAlbum[]"
        }),
        ("History", "getTopTracks") => json!({
            "domain": "History",
            "method": "getTopTracks",
            "description": "Get up to limit top tracks by listening time (msPlayed descending, then title ascending) in the range.",
            "params": [
                { "name": "range", "type": "HistoryTimeRange" },
                { "name": "limit", "type": "number" }
            ],
            "returns": "TopTrack[]"
        }),
        ("History", "getSummary") => json!({
            "domain": "History",
            "method": "getSummary",
            "description": "Get a plain-text listening summary for a rolling period ending now (\"week\" 7d, \"month\" 30d, \"year\" 365d, or \"all\" from the start of history) with total time and up to limit (default 10) top artists, albums, and tracks—prefer this for general listening questions and use the JSON methods for structured data or custom ranges.",
            "params": [
                { "name": "period", "type": "\"week\" | \"month\" | \"year\" | \"all\"" },
                { "name": "limit", "type": "number?" }
            ],
            "returns": "string"
        }),

        _ => {
            let domain_check = list_methods(domain);
            match domain_check {
                Ok(domain_info) => {
                    let available = domain_info["methods"]
                        .as_array()
                        .map(|methods| {
                            methods
                                .iter()
                                .filter_map(|method| method.as_str())
                                .collect::<Vec<_>>()
                                .join(", ")
                        })
                        .unwrap_or_default();
                    return Err(format!(
                        "Unknown method '{method}' in domain '{domain}'. Available methods: {available}."
                    ));
                }
                Err(_) => {
                    return Err(format!(
                        "Unknown domain: '{domain}'. Available domains: Queue, Playback, Metadata, Favorites, Playlists, Dashboard, Providers, Lyrics, Navigation, Views, Windows, History."
                    ));
                }
            }
        }
    };

    Ok(result)
}

pub fn describe_type(type_name: &str) -> Result<Value, String> {
    let result = match type_name {
        "ProviderRef" => json!({
            "type": "ProviderRef",
            "description": "A reference to an entity within a specific provider (e.g. a MusicBrainz artist, a YouTube video).",
            "fields": {
                "provider": { "type": "string", "description": "Provider identifier" },
                "id": { "type": "string", "description": "Entity ID within the provider" },
                "url": { "type": "string", "optional": true, "description": "URL to the entity on the provider" }
            }
        }),
        "ArtistCredit" => json!({
            "type": "ArtistCredit",
            "description": "A credited artist on a track or album, with roles.",
            "fields": {
                "name": { "type": "string" },
                "roles": { "type": "string[]", "description": "e.g. [\"performer\", \"composer\"]" },
                "source": { "type": "ProviderRef", "optional": true }
            }
        }),
        "Artwork" => json!({
            "type": "Artwork",
            "description": "A single image at a specific size and purpose.",
            "fields": {
                "url": { "type": "string" },
                "width": { "type": "number", "optional": true },
                "height": { "type": "number", "optional": true },
                "purpose": { "type": "\"avatar\" | \"cover\" | \"background\" | \"thumbnail\"", "optional": true },
                "source": { "type": "ProviderRef", "optional": true }
            }
        }),
        "ArtworkSet" => json!({
            "type": "ArtworkSet",
            "description": "A collection of artwork images at different sizes and purposes.",
            "fields": {
                "items": { "type": "Artwork[]" }
            }
        }),
        "ArtistRef" => json!({
            "type": "ArtistRef",
            "description": "A lightweight reference to an artist entity.",
            "fields": {
                "name": { "type": "string" },
                "disambiguation": { "type": "string", "optional": true },
                "artwork": { "type": "ArtworkSet", "optional": true },
                "source": { "type": "ProviderRef" }
            }
        }),
        "AlbumRef" => json!({
            "type": "AlbumRef",
            "description": "A lightweight reference to an album.",
            "fields": {
                "title": { "type": "string" },
                "artists": { "type": "ArtistRef[]", "optional": true },
                "artwork": { "type": "ArtworkSet", "optional": true },
                "source": { "type": "ProviderRef" }
            }
        }),
        "TrackRef" => json!({
            "type": "TrackRef",
            "description": "A lightweight reference to a track (used in album track listings).",
            "fields": {
                "title": { "type": "string" },
                "artists": { "type": "ArtistRef[]" },
                "artwork": { "type": "ArtworkSet", "optional": true },
                "source": { "type": "ProviderRef" }
            }
        }),
        "LocalFileInfo" => json!({
            "type": "LocalFileInfo",
            "description": "Metadata about a local audio file.",
            "fields": {
                "fileUri": { "type": "string" },
                "fileSize": { "type": "number", "optional": true },
                "format": { "type": "string", "optional": true },
                "bitrateKbps": { "type": "number", "optional": true },
                "sampleRateHz": { "type": "number", "optional": true },
                "channels": { "type": "number", "optional": true },
                "fingerprint": { "type": "string", "optional": true },
                "scannedAtIso": { "type": "string", "optional": true }
            }
        }),
        "Stream" => json!({
            "type": "Stream",
            "description": "A resolved audio stream URL with quality metadata.",
            "fields": {
                "url": { "type": "string" },
                "protocol": { "type": "\"file\" | \"http\" | \"https\" | \"hls\"" },
                "mimeType": { "type": "string", "optional": true },
                "bitrateKbps": { "type": "number", "optional": true },
                "codec": { "type": "string", "optional": true },
                "container": { "type": "string", "optional": true },
                "qualityLabel": { "type": "string", "optional": true },
                "durationMs": { "type": "number", "optional": true },
                "contentLengthBytes": { "type": "number", "optional": true },
                "source": { "type": "ProviderRef" }
            }
        }),
        "StreamCandidate" => json!({
            "type": "StreamCandidate",
            "description": "A potential stream source for a track, possibly with a resolved stream.",
            "fields": {
                "id": { "type": "string" },
                "title": { "type": "string" },
                "durationMs": { "type": "number", "optional": true },
                "thumbnail": { "type": "string", "optional": true },
                "stream": { "type": "Stream", "optional": true },
                "lastResolvedAtIso": { "type": "string", "optional": true },
                "failed": { "type": "boolean" },
                "source": { "type": "ProviderRef" }
            }
        }),
        "Track" => json!({
            "type": "Track",
            "description": "A full track with metadata, artwork, and optional streaming info.",
            "fields": {
                "title": { "type": "string" },
                "artists": { "type": "ArtistCredit[]" },
                "album": { "type": "AlbumRef", "optional": true },
                "durationMs": { "type": "number", "optional": true },
                "trackNumber": { "type": "number", "optional": true },
                "disc": { "type": "string", "optional": true },
                "artwork": { "type": "ArtworkSet", "optional": true },
                "tags": { "type": "string[]", "optional": true },
                "source": { "type": "ProviderRef" },
                "localFile": { "type": "LocalFileInfo", "optional": true },
                "streamCandidates": { "type": "StreamCandidate[]", "optional": true }
            }
        }),
        "QueueItem" => json!({
            "type": "QueueItem",
            "description": "A track in the playback queue with its loading status.",
            "fields": {
                "id": { "type": "string" },
                "track": { "type": "Track" },
                "status": { "type": "\"idle\" | \"loading\" | \"success\" | \"error\"" },
                "error": { "type": "string", "optional": true },
                "addedAtIso": { "type": "string" }
            }
        }),
        "Queue" => json!({
            "type": "Queue",
            "description": "The playback queue state.",
            "fields": {
                "items": { "type": "QueueItem[]", "description": "The items in the sequence that the user sees in the queue panel" },
                "currentIndex": { "type": "number", "description": "Position of the current item in items" },
                "playOrder": { "type": "PlayOrder" }
            }
        }),
        "PlayOrder" => json!({
            "type": "PlayOrder",
            "description": "The sequence in which the queue items play. With shuffle off, this is the sequence of the queue items. With shuffle on, this is the shuffled sequence.",
            "fields": {
                "itemIds": { "type": "string[]", "description": "The IDs of all queue items, in the sequence in which they play" },
                "currentIndex": { "type": "number", "description": "Position of the current item in itemIds. The items before it played. The items after it play next" }
            }
        }),
        "PlaylistRef" => json!({
            "type": "PlaylistRef",
            "description": "A lightweight reference to a playlist.",
            "fields": {
                "id": { "type": "string" },
                "name": { "type": "string" },
                "artwork": { "type": "ArtworkSet", "optional": true },
                "source": { "type": "ProviderRef" }
            }
        }),
        "PlaylistItem" => json!({
            "type": "PlaylistItem",
            "description": "A track within a playlist.",
            "fields": {
                "id": { "type": "string" },
                "track": { "type": "Track" },
                "note": { "type": "string", "optional": true },
                "addedAtIso": { "type": "string" }
            }
        }),
        "Playlist" => json!({
            "type": "Playlist",
            "description": "A full playlist with metadata and items.",
            "fields": {
                "id": { "type": "string" },
                "name": { "type": "string" },
                "description": { "type": "string", "optional": true },
                "artwork": { "type": "ArtworkSet", "optional": true },
                "tags": { "type": "string[]", "optional": true },
                "createdAtIso": { "type": "string" },
                "lastModifiedIso": { "type": "string" },
                "origin": { "type": "ProviderRef", "optional": true },
                "isReadOnly": { "type": "boolean" },
                "parentId": { "type": "string", "optional": true },
                "items": { "type": "PlaylistItem[]" }
            }
        }),
        "PlaylistIndexEntry" => json!({
            "type": "PlaylistIndexEntry",
            "description": "Summary info for a playlist in the index.",
            "fields": {
                "kind": { "type": "\"playlist\"" },
                "id": { "type": "string" },
                "name": { "type": "string" },
                "createdAtIso": { "type": "string" },
                "lastModifiedIso": { "type": "string" },
                "isReadOnly": { "type": "boolean" },
                "artwork": { "type": "ArtworkSet", "optional": true },
                "itemCount": { "type": "number" },
                "totalDurationMs": { "type": "number" },
                "thumbnails": { "type": "string[]", "description": "Artwork URLs used for the playlist card" }
            }
        }),
        "PlaylistFolder" => json!({
            "type": "PlaylistFolder",
            "description": "A folder of playlists. Folders cannot contain folders.",
            "fields": {
                "kind": { "type": "\"folder\"" },
                "id": { "type": "string" },
                "name": { "type": "string" },
                "playlists": { "type": "PlaylistIndexEntry[]", "description": "The playlists in the folder, in display order" }
            }
        }),
        "SearchParams" => json!({
            "type": "SearchParams",
            "description": "Parameters for a music search query.",
            "fields": {
                "query": { "type": "string" },
                "types": { "type": "\"artists\" | \"albums\" | \"tracks\" | \"playlists\"[]", "optional": true, "description": "Categories to search" },
                "limit": { "type": "number", "optional": true }
            }
        }),
        "SearchResults" => json!({
            "type": "SearchResults",
            "description": "Results from a music search, grouped by category.",
            "fields": {
                "artists": { "type": "ArtistRef[]", "optional": true },
                "albums": { "type": "AlbumRef[]", "optional": true },
                "tracks": { "type": "Track[]", "optional": true },
                "playlists": { "type": "PlaylistRef[]", "optional": true }
            }
        }),
        "Album" => json!({
            "type": "Album",
            "description": "A full album with track listing and metadata.",
            "fields": {
                "title": { "type": "string" },
                "artists": { "type": "ArtistCredit[]" },
                "tracks": { "type": "TrackRef[]", "optional": true },
                "releaseDate": { "type": "ReleaseDate", "optional": true, "description": "Release date with precision" },
                "genres": { "type": "string[]", "optional": true },
                "artwork": { "type": "ArtworkSet", "optional": true },
                "source": { "type": "ProviderRef" }
            }
        }),
        "ReleaseDate" => json!({
            "type": "ReleaseDate",
            "description": "A date with precision indicator.",
            "fields": {
                "precision": { "type": "\"year\" | \"month\" | \"day\"" },
                "dateIso": { "type": "string" }
            }
        }),
        "ArtistBio" => json!({
            "type": "ArtistBio",
            "description": "An artist's biography, tags, and tour status.",
            "fields": {
                "name": { "type": "string" },
                "disambiguation": { "type": "string", "optional": true },
                "bio": { "type": "string", "optional": true },
                "onTour": { "type": "boolean", "optional": true },
                "artwork": { "type": "ArtworkSet", "optional": true },
                "tags": { "type": "string[]", "optional": true },
                "source": { "type": "ProviderRef" }
            }
        }),
        "ArtistSocialStats" => json!({
            "type": "ArtistSocialStats",
            "description": "An artist's social media and platform statistics.",
            "fields": {
                "name": { "type": "string" },
                "artwork": { "type": "ArtworkSet", "optional": true },
                "city": { "type": "string", "optional": true },
                "country": { "type": "string", "optional": true },
                "followersCount": { "type": "number", "optional": true },
                "followingsCount": { "type": "number", "optional": true },
                "trackCount": { "type": "number", "optional": true },
                "playlistCount": { "type": "number", "optional": true },
                "source": { "type": "ProviderRef" }
            }
        }),
        "PlaybackState" => json!({
            "type": "PlaybackState",
            "description": "Current audio playback state.",
            "fields": {
                "status": { "type": "\"playing\" | \"paused\" | \"stopped\"" },
                "seek": { "type": "number", "description": "Current position in seconds" },
                "duration": { "type": "number", "description": "Total duration in seconds" }
            }
        }),
        "FavoriteEntry" => json!({
            "type": "FavoriteEntry",
            "description": "A favorited item with timestamp. The ref field contains the actual entity (Track, AlbumRef, or ArtistRef).",
            "fields": {
                "ref": { "type": "Track | AlbumRef | ArtistRef", "description": "The favorited entity" },
                "addedAtIso": { "type": "string" }
            }
        }),
        "AttributedResult" => json!({
            "type": "AttributedResult",
            "description": "A batch of results from a specific provider.",
            "fields": {
                "providerId": { "type": "string" },
                "metadataProviderId": { "type": "string", "optional": true },
                "providerName": { "type": "string" },
                "items": { "type": "any[]", "description": "Array of result items (Track, ArtistRef, AlbumRef, or PlaylistRef depending on the endpoint)" }
            }
        }),
        "StreamResolutionResult" => json!({
            "type": "StreamResolutionResult",
            "description": "Result of resolving stream candidates for a track. Either succeeds with candidates or fails with an error.",
            "fields": {
                "success": { "type": "boolean" },
                "candidates": { "type": "StreamCandidate[]", "optional": true, "description": "Present when success is true" },
                "error": { "type": "string", "optional": true, "description": "Present when success is false" }
            }
        }),
        "ProviderDescriptor" => json!({
            "type": "ProviderDescriptor",
            "description": "Describes a registered provider (metadata, streaming, dashboard, etc.).",
            "fields": {
                "id": { "type": "string" },
                "kind": { "type": "string", "description": "Provider kind: metadata, streaming, lyrics, dashboard, etc." },
                "name": { "type": "string" },
                "pluginId": { "type": "string", "optional": true }
            }
        }),
        "YtdlpSearchResult" => json!({
            "type": "YtdlpSearchResult",
            "description": "A YouTube search result from yt-dlp.",
            "fields": {
                "id": { "type": "string", "description": "YouTube video ID" },
                "title": { "type": "string" },
                "duration": { "type": "number | null" },
                "thumbnail": { "type": "string | null" }
            }
        }),
        "YtdlpStreamInfo" => json!({
            "type": "YtdlpStreamInfo",
            "description": "A resolved YouTube audio stream from yt-dlp.",
            "fields": {
                "stream_url": { "type": "string" },
                "duration": { "type": "number | null" },
                "title": { "type": "string | null" },
                "container": { "type": "string | null" },
                "codec": { "type": "string | null" }
            }
        }),
        "QueueItemStateUpdate" => json!({
            "type": "QueueItemStateUpdate",
            "description": "Partial update for a queue item status.",
            "fields": {
                "status": { "type": "\"idle\" | \"loading\" | \"success\" | \"error\"", "optional": true },
                "error": { "type": "string", "optional": true }
            }
        }),
        "AttributedLyrics" => json!({
            "type": "AttributedLyrics",
            "description": "Lyrics from a specific lyrics provider.",
            "fields": {
                "providerId": { "type": "string" },
                "providerName": { "type": "string" },
                "lyrics": { "type": "Lyrics" }
            }
        }),
        "Lyrics" => json!({
            "type": "Lyrics",
            "description": "Lyrics of a track. The type field selects the shape: plain lyrics have no timing, lineSynced lines have startMs and endMs, wordSynced lines and segments have startMs and endMs, and instrumental has no sections.",
            "fields": {
                "type": { "type": "\"plain\" | \"lineSynced\" | \"wordSynced\" | \"instrumental\"" },
                "metadata": { "type": "LyricsMetadata" },
                "sections": { "type": "LyricsSection[]", "optional": true, "description": "Absent when type is instrumental" }
            }
        }),
        "LyricsMetadata" => json!({
            "type": "LyricsMetadata",
            "description": "Information about the lyrics as a whole.",
            "fields": {
                "vocalists": { "type": "LyricsVocalist[]", "optional": true }
            }
        }),
        "LyricsVocalist" => json!({
            "type": "LyricsVocalist",
            "description": "A person or group who sings lines of the lyrics.",
            "fields": {
                "id": { "type": "string", "description": "Referenced by LyricsLine.vocalistIds" },
                "name": { "type": "string", "optional": true },
                "type": { "type": "\"person\" | \"group\"" }
            }
        }),
        "LyricsSection" => json!({
            "type": "LyricsSection",
            "description": "A group of lines, such as a verse or a chorus.",
            "fields": {
                "label": { "type": "string", "optional": true, "description": "Section header as given by the provider, e.g. \"Verse 2\"" },
                "lines": { "type": "LyricsLine[]" }
            }
        }),
        "LyricsLine" => json!({
            "type": "LyricsLine",
            "description": "One line of lyrics.",
            "fields": {
                "segments": { "type": "LyricsSegment[]", "description": "The text of the line. In wordSynced lyrics, each segment is a timed word, syllable, or character" },
                "background": { "type": "LyricsSegment[]", "optional": true, "description": "Background vocals" },
                "vocalistIds": { "type": "string[]", "optional": true },
                "annotations": { "type": "LineAnnotation[]", "optional": true },
                "startMs": { "type": "number", "optional": true, "description": "Present in lineSynced and wordSynced lyrics" },
                "endMs": { "type": "number", "optional": true, "description": "Present in lineSynced and wordSynced lyrics" }
            }
        }),
        "LyricsSegment" => json!({
            "type": "LyricsSegment",
            "description": "A run of text in a line.",
            "fields": {
                "text": { "type": "string" },
                "ruby": { "type": "string", "optional": true, "description": "Reading shown above the whole text, e.g. furigana" },
                "startMs": { "type": "number", "optional": true, "description": "Present in wordSynced lyrics" },
                "endMs": { "type": "number", "optional": true, "description": "Present in wordSynced lyrics" }
            }
        }),
        "LineAnnotation" => json!({
            "type": "LineAnnotation",
            "description": "A translation or romanization of a whole line.",
            "fields": {
                "type": { "type": "\"translation\" | \"romanization\"" },
                "language": { "type": "string", "description": "BCP 47 language code" },
                "text": { "type": "string" }
            }
        }),
        "NavigationLocation" => json!({
            "type": "NavigationLocation",
            "description": "The location of a page in the player, in the shape of the browser Location.",
            "fields": {
                "href": { "type": "string", "description": "Full path with search string, e.g. /search?q=radiohead" },
                "pathname": { "type": "string", "description": "Path without search string, e.g. /search" },
                "search": { "type": "Record<string, unknown>", "description": "Parsed search parameters, e.g. { \"q\": \"radiohead\" }" },
                "hash": { "type": "string" }
            }
        }),
        "RawViewDefinition" => json!({
            "type": "RawViewDefinition",
            "description": "A view for the left sidebar, as TSX source. Views.register gives the format of the source.",
            "fields": {
                "id": { "type": "string", "description": "ID of the view. The view opens at /plugin/bridge/<id>. To replace a view, call register again with the same id." },
                "title": { "type": "string", "description": "Text of the sidebar entry." },
                "icon": { "type": "string", "description": "Name of a Lucide icon, for example ChartBar." },
                "source": { "type": "string", "description": "One TSX module with the components of all routes." },
                "routes": { "type": "RawViewRoute[]" }
            }
        }),
        "RawViewRoute" => json!({
            "type": "RawViewRoute",
            "description": "A page of a view.",
            "fields": {
                "path": { "type": "string", "description": "Path in the view, for example / or /track/$index. Start a segment with $ to make it a parameter." },
                "export": { "type": "string", "optional": true, "description": "Name of the export to show on this route. If export is not set, the default export shows." }
            }
        }),
        "OpenWindowRequest" => json!({
            "type": "OpenWindowRequest",
            "description": "Options and component params for a window opened with Windows.open.",
            "fields": {
                "options": { "type": "WindowOptions", "optional": true, "description": "Tauri window options, for example title, width, height, resizable, decorations, transparent, and alwaysOnTop." },
                "params": { "type": "any", "optional": true, "description": "Value passed to the component in its params prop." }
            }
        }),
        "WindowComponentSource" => json!({
            "type": "WindowComponentSource",
            "description": "TSX source string for one module. Its default export is the window component. It can import only react, @nuclearplayer/ui, and @nuclearplayer/plugin-sdk. The component receives { windowId, params, currentWindow, api }. windowId is the window ID, params comes from OpenWindowRequest, and api is the plugin API. currentWindow has send(message), listen(listener), and close(). listen returns a function that stops the listener."
        }),
        "WindowOptions" => window_options(),
        "HistoryTimeRange" => json!({
            "type": "HistoryTimeRange",
            "description": "Inclusive time range matched against each play's start time.",
            "fields": {
                "from": { "type": "number", "description": "Start of the range in epoch milliseconds (inclusive)." },
                "to": { "type": "number", "description": "End of the range in epoch milliseconds (inclusive)." }
            }
        }),
        "HistoryPageRequest" => json!({
            "type": "HistoryPageRequest",
            "description": "Pagination parameters for History.getEntries.",
            "fields": {
                "limit": { "type": "number", "description": "Maximum number of plays to return in the page." },
                "offset": { "type": "number", "description": "Number of newest plays to skip before starting the page." }
            }
        }),
        "HistoryPage" => json!({
            "type": "HistoryPage",
            "description": "One page of listening history entries with the total play count.",
            "fields": {
                "items": { "type": "HistoryEntry[]", "description": "Plays in the page, newest first." },
                "total": { "type": "number", "description": "Total number of recorded plays in the entire history." }
            }
        }),
        "HistoryEntry" => json!({
            "type": "HistoryEntry",
            "description": "One recorded play of a track.",
            "fields": {
                "playId": { "type": "string", "description": "ID of the play." },
                "title": { "type": "string", "description": "Track title." },
                "artists": { "type": "string[]", "description": "Artist names." },
                "albumTitle": { "type": "string | null", "description": "Album title." },
                "durationMs": { "type": "number | null", "description": "Track length in milliseconds." },
                "artworkUrl": { "type": "string | null", "description": "Artwork URL." },
                "provider": { "type": "string | null", "description": "ID of the provider that played the track." },
                "providerId": { "type": "string | null", "description": "ID of the track at the provider." },
                "startedAt": { "type": "number", "description": "Start time in epoch milliseconds." },
                "msPlayed": { "type": "number", "description": "Listening time in milliseconds, without paused time." },
                "endReason": { "type": "\"finished\" | \"skipped\" | \"stopped\" | null", "description": "How the play ended, or null if it has not ended." },
                "endPositionMs": { "type": "number | null", "description": "Track position in milliseconds when the play ended." }
            }
        }),
        "TopArtist" => json!({
            "type": "TopArtist",
            "description": "An artist with total active listening time and play count over a time range.",
            "fields": {
                "name": { "type": "string", "description": "Artist name." },
                "artworkUrl": { "type": "string | null", "description": "Artwork URL." },
                "msPlayed": { "type": "number", "description": "Total active listening time in milliseconds, excluding paused time." },
                "plays": { "type": "number", "description": "Number of plays in the range." }
            }
        }),
        "TopAlbum" => json!({
            "type": "TopAlbum",
            "description": "An album with total active listening time and play count over a time range.",
            "fields": {
                "title": { "type": "string", "description": "Album title." },
                "artist": { "type": "string", "description": "Name of the first credited artist." },
                "artworkUrl": { "type": "string | null", "description": "Artwork URL." },
                "msPlayed": { "type": "number", "description": "Total active listening time in milliseconds, excluding paused time." },
                "plays": { "type": "number", "description": "Number of track plays in the range." }
            }
        }),
        "TopTrack" => json!({
            "type": "TopTrack",
            "description": "A track with total active listening time and play count over a time range.",
            "fields": {
                "title": { "type": "string", "description": "Track title." },
                "artists": { "type": "string[]", "description": "Artist names." },
                "artworkUrl": { "type": "string | null", "description": "Artwork URL." },
                "msPlayed": { "type": "number", "description": "Total active listening time in milliseconds, excluding paused time." },
                "plays": { "type": "number", "description": "Number of plays in the range." }
            }
        }),
        _ => {
            return Err(format!(
                "Unknown type: '{type_name}'. Available types: ProviderRef, ArtistCredit, Artwork, ArtworkSet, ArtistRef, AlbumRef, TrackRef, LocalFileInfo, Stream, StreamCandidate, Track, QueueItem, Queue, PlayOrder, PlaylistRef, PlaylistItem, Playlist, PlaylistIndexEntry, PlaylistFolder, SearchParams, SearchResults, Album, ReleaseDate, ArtistBio, ArtistSocialStats, PlaybackState, FavoriteEntry, AttributedResult, StreamResolutionResult, ProviderDescriptor, YtdlpSearchResult, YtdlpStreamInfo, QueueItemStateUpdate, AttributedLyrics, Lyrics, LyricsMetadata, LyricsVocalist, LyricsSection, LyricsLine, LyricsSegment, LineAnnotation, NavigationLocation, RawViewDefinition, RawViewRoute, OpenWindowRequest, WindowComponentSource, WindowOptions, HistoryTimeRange, HistoryPageRequest, HistoryPage, HistoryEntry, TopArtist, TopAlbum, TopTrack."
            ))
        }
    };

    Ok(result)
}

fn window_options() -> Value {
    let size_and_position = json!({
        "center": { "type": "boolean", "optional": true, "description": "Center the window on the screen." },
        "x": { "type": "number", "optional": true, "description": "Initial distance from the left edge of the screen. Applies only when y is set." },
        "y": { "type": "number", "optional": true, "description": "Initial distance from the top edge of the screen. Applies only when x is set." },
        "width": { "type": "number", "optional": true, "description": "Initial width." },
        "height": { "type": "number", "optional": true, "description": "Initial height." },
        "minWidth": { "type": "number", "optional": true, "description": "Minimum width. Applies only when minHeight is set." },
        "minHeight": { "type": "number", "optional": true, "description": "Minimum height. Applies only when minWidth is set." },
        "maxWidth": { "type": "number", "optional": true, "description": "Maximum width. Applies only when maxHeight is set." },
        "maxHeight": { "type": "number", "optional": true, "description": "Maximum height. Applies only when maxWidth is set." },
        "preventOverflow": { "type": "boolean | { width: number, height: number }", "optional": true, "description": "Keep the new window inside the monitor work area on creation. An object sets a margin." }
    });
    let behavior = json!({
        "title": { "type": "string", "optional": true, "description": "Window title." },
        "resizable": { "type": "boolean", "optional": true },
        "fullscreen": { "type": "boolean", "optional": true },
        "focus": { "type": "boolean", "optional": true, "description": "Focus the window when it opens." },
        "focusable": { "type": "boolean", "optional": true },
        "transparent": { "type": "boolean", "optional": true },
        "maximized": { "type": "boolean", "optional": true, "description": "Open the window maximized." },
        "visible": { "type": "boolean", "optional": true, "description": "Show the window immediately when it opens." },
        "decorations": { "type": "boolean", "optional": true, "description": "Show the window borders and title bar." },
        "alwaysOnTop": { "type": "boolean", "optional": true },
        "alwaysOnBottom": { "type": "boolean", "optional": true },
        "contentProtected": { "type": "boolean", "optional": true, "description": "Stop other apps from capturing the window contents." },
        "skipTaskbar": { "type": "boolean", "optional": true, "description": "Do not show the window in the taskbar." },
        "maximizable": { "type": "boolean", "optional": true, "description": "Enable the native maximize button. Defaults to true." },
        "minimizable": { "type": "boolean", "optional": true, "description": "Enable the native minimize button. Defaults to true." },
        "closable": { "type": "boolean", "optional": true, "description": "Enable the native close button. Defaults to true." },
        "javascriptDisabled": { "type": "boolean", "optional": true }
    });
    let platform_specific = json!({
        "noRedirectionBitmap": { "type": "boolean", "optional": true, "description": "Windows only. Stops a white flash before a transparent window renders." },
        "shadow": { "type": "boolean", "optional": true, "description": "Show a window shadow. Not supported on Linux." },
        "theme": { "type": "\"light\" | \"dark\"", "optional": true, "description": "Initial window theme. Defaults to the system theme. Windows and macOS only." },
        "titleBarStyle": { "type": "\"visible\" | \"transparent\" | \"overlay\"", "optional": true, "description": "Style of the title bar. macOS only." },
        "trafficLightPosition": { "type": "{ x: number, y: number }", "optional": true, "description": "Position of the window controls on macOS. Needs titleBarStyle \"overlay\" and decorations true." },
        "hiddenTitle": { "type": "boolean", "optional": true, "description": "Hide the window title. macOS only." },
        "tabbingIdentifier": { "type": "string", "optional": true, "description": "Group windows with the same identifier into tabs. macOS only." },
        "visibleOnAllWorkspaces": { "type": "boolean", "optional": true, "description": "Show the window on all workspaces. Not supported on Windows." },
        "windowEffects": { "type": "{ effects: string[], state?: string, radius?: number, color?: string | number[], interactive?: boolean }", "optional": true, "description": "Native window effects, such as mica, acrylic, or blur. Needs transparent true. Not supported on Linux." },
        "backgroundColor": { "type": "string | [number, number, number] | [number, number, number, number] | { red: number, green: number, blue: number, alpha: number }", "optional": true, "description": "Window background color. Windows ignores the alpha channel." },
        "backgroundThrottling": { "type": "\"disabled\" | \"throttle\" | \"suspend\"", "optional": true, "description": "Webview throttling when the window is in the background. macOS only." },
        "allowLinkPreview": { "type": "boolean", "optional": true, "description": "Show a link preview on a long press. macOS only." },
        "scrollBarStyle": { "type": "\"default\" | \"fluentOverlay\"", "optional": true, "description": "Native scrollbar style. fluentOverlay is Windows only." }
    });

    let mut fields = serde_json::Map::new();
    for group in [size_and_position, behavior, platform_specific] {
        if let Value::Object(group_fields) = group {
            fields.extend(group_fields);
        }
    }

    json!({
        "type": "WindowOptions",
        "description": "Tauri window options for a window opened with Windows.open. All fields are optional. Sizes and positions are in logical pixels.",
        "fields": fields
    })
}

#[cfg(test)]
mod tests {
    use std::collections::BTreeSet;

    use super::*;

    const DOMAINS: [&str; 12] = [
        "Queue",
        "Playback",
        "Metadata",
        "Favorites",
        "Playlists",
        "Dashboard",
        "Providers",
        "Lyrics",
        "Navigation",
        "Views",
        "Windows",
        "History",
    ];
    const BUILT_IN_TYPES: [&str; 1] = ["Record"];

    fn type_names(type_expression: &str) -> Vec<String> {
        type_expression
            .split(|character: char| !character.is_ascii_alphanumeric())
            .filter(|word| word.starts_with(|first: char| first.is_ascii_uppercase()))
            .filter(|word| !BUILT_IN_TYPES.contains(word))
            .map(str::to_string)
            .collect()
    }

    fn types_named_by_methods() -> Vec<String> {
        let mut names = Vec::new();
        for domain in DOMAINS {
            let methods = list_methods(domain).unwrap()["methods"].clone();
            for method in methods.as_array().unwrap() {
                let details = method_details(domain, method.as_str().unwrap()).unwrap();
                for param in details["params"].as_array().unwrap() {
                    names.extend(type_names(param["type"].as_str().unwrap()));
                }
                names.extend(type_names(details["returns"].as_str().unwrap()));
            }
        }
        names
    }

    #[test]
    fn describes_every_type_that_a_method_or_type_refers_to() {
        let mut pending = types_named_by_methods();
        let mut seen = BTreeSet::new();
        let mut unknown = BTreeSet::new();

        while let Some(name) = pending.pop() {
            if !seen.insert(name.clone()) {
                continue;
            }
            let Ok(description) = describe_type(&name) else {
                unknown.insert(name);
                continue;
            };
            if let Some(fields) = description["fields"].as_object() {
                for field in fields.values() {
                    pending.extend(type_names(field["type"].as_str().unwrap()));
                }
            }
        }

        assert_eq!(unknown, BTreeSet::<String>::new());
    }
}
