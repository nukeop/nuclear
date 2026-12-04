# Nuclear MCP Data Types

This file lists every data type returned by `describe_type`.

## ProviderRef

A reference to an entity in a specific provider (for example, a MusicBrainz artist or a YouTube video).

- `provider`: `string` - Provider identifier
- `id`: `string` - Entity ID in the provider
- `url`: `string` (optional) - URL to the entity on the provider

## ArtistCredit

A credited artist on a track or album, with roles.

- `name`: `string`
- `roles`: `string[]` - For example, `["performer", "composer"]`
- `source`: `ProviderRef` (optional)

## Artwork

One image with a specific size and purpose.

- `url`: `string`
- `width`: `number` (optional)
- `height`: `number` (optional)
- `purpose`: `"avatar" | "cover" | "background" | "thumbnail"` (optional)
- `source`: `ProviderRef` (optional)

## ArtworkSet

A collection of artwork images with different sizes and purposes.

- `items`: `Artwork[]`

## ArtistRef

A lightweight reference to an artist entity.

- `name`: `string`
- `disambiguation`: `string` (optional)
- `artwork`: `ArtworkSet` (optional)
- `source`: `ProviderRef`

## AlbumRef

A lightweight reference to an album.

- `title`: `string`
- `artists`: `ArtistRef[]` (optional)
- `artwork`: `ArtworkSet` (optional)
- `source`: `ProviderRef`

## TrackRef

A lightweight reference to a track. Nuclear uses this type in album track listings.

- `title`: `string`
- `artists`: `ArtistRef[]`
- `artwork`: `ArtworkSet` (optional)
- `source`: `ProviderRef`

## LocalFileInfo

Metadata about a local audio file.

- `fileUri`: `string`
- `fileSize`: `number` (optional)
- `format`: `string` (optional)
- `bitrateKbps`: `number` (optional)
- `sampleRateHz`: `number` (optional)
- `channels`: `number` (optional)
- `fingerprint`: `string` (optional)
- `scannedAtIso`: `string` (optional)

## Stream

A resolved audio stream URL with quality metadata.

- `url`: `string`
- `protocol`: `"file" | "http" | "https" | "hls"`
- `mimeType`: `string` (optional)
- `bitrateKbps`: `number` (optional)
- `codec`: `string` (optional)
- `container`: `string` (optional)
- `qualityLabel`: `string` (optional)
- `durationMs`: `number` (optional)
- `contentLengthBytes`: `number` (optional)
- `source`: `ProviderRef`

## StreamCandidate

A candidate stream source for a track, optionally with a resolved stream.

- `id`: `string`
- `title`: `string`
- `durationMs`: `number` (optional)
- `thumbnail`: `string` (optional)
- `stream`: `Stream` (optional)
- `lastResolvedAtIso`: `string` (optional)
- `failed`: `boolean`
- `source`: `ProviderRef`

## Track

A full track with metadata, artwork, and optional streaming information.

- `title`: `string`
- `artists`: `ArtistCredit[]`
- `album`: `AlbumRef` (optional)
- `durationMs`: `number` (optional)
- `trackNumber`: `number` (optional)
- `disc`: `string` (optional)
- `artwork`: `ArtworkSet` (optional)
- `tags`: `string[]` (optional)
- `source`: `ProviderRef`
- `localFile`: `LocalFileInfo` (optional)
- `streamCandidates`: `StreamCandidate[]` (optional)

## QueueItem

A track in the playback queue with its loading status.

- `id`: `string`
- `track`: `Track`
- `status`: `"idle" | "loading" | "success" | "error"`
- `error`: `string` (optional)
- `addedAtIso`: `string`

## Queue

The playback queue state.

- `items`: `QueueItem[]` - The items in the sequence shown in the queue panel
- `currentIndex`: `number` - Position of the current item in `items`
- `playOrder`: `PlayOrder`

## PlayOrder

The sequence in which the queue items play. With shuffle off, this is the sequence of the queue items. With shuffle on, this is the shuffled sequence.

- `itemIds`: `string[]` - The IDs of all queue items, in play order
- `currentIndex`: `number` - Position of the current item in `itemIds`. Items before it played. Items after it play next

## PlaylistRef

A lightweight reference to a playlist.

- `id`: `string`
- `name`: `string`
- `artwork`: `ArtworkSet` (optional)
- `source`: `ProviderRef`

## PlaylistItem

A track in a playlist.

- `id`: `string`
- `track`: `Track`
- `note`: `string` (optional)
- `addedAtIso`: `string`

## Playlist

A full playlist with metadata and items.

- `id`: `string`
- `name`: `string`
- `description`: `string` (optional)
- `artwork`: `ArtworkSet` (optional)
- `tags`: `string[]` (optional)
- `createdAtIso`: `string`
- `lastModifiedIso`: `string`
- `origin`: `ProviderRef` (optional)
- `isReadOnly`: `boolean`
- `parentId`: `string` (optional)
- `items`: `PlaylistItem[]`

## PlaylistIndexEntry

Summary fields for a playlist in the index.

- `kind`: `"playlist"`
- `id`: `string`
- `name`: `string`
- `createdAtIso`: `string`
- `lastModifiedIso`: `string`
- `isReadOnly`: `boolean`
- `artwork`: `ArtworkSet` (optional)
- `itemCount`: `number`
- `totalDurationMs`: `number`
- `thumbnails`: `string[]` - Artwork URLs for the playlist card

## PlaylistFolder

A folder of playlists. A folder cannot contain other folders.

- `kind`: `"folder"`
- `id`: `string`
- `name`: `string`
- `playlists`: `PlaylistIndexEntry[]` - The playlists in the folder, in display order

## SearchParams

Parameters for a music search query.

- `query`: `string`
- `types`: `("artists" | "albums" | "tracks" | "playlists")[]` (optional) - Categories to search
- `limit`: `number` (optional)

## SearchResults

Results from a music search, grouped by category.

- `artists`: `ArtistRef[]` (optional)
- `albums`: `AlbumRef[]` (optional)
- `tracks`: `Track[]` (optional)
- `playlists`: `PlaylistRef[]` (optional)

## Album

A full album with track listing and metadata.

- `title`: `string`
- `artists`: `ArtistCredit[]`
- `tracks`: `TrackRef[]` (optional)
- `releaseDate`: `ReleaseDate` (optional) - Release date with precision
- `genres`: `string[]` (optional)
- `artwork`: `ArtworkSet` (optional)
- `source`: `ProviderRef`

## ReleaseDate

A date with a precision indicator.

- `precision`: `"year" | "month" | "day"`
- `dateIso`: `string`

## ArtistBio

The biography, tags, and tour status of an artist.

- `name`: `string`
- `disambiguation`: `string` (optional)
- `bio`: `string` (optional)
- `onTour`: `boolean` (optional)
- `artwork`: `ArtworkSet` (optional)
- `tags`: `string[]` (optional)
- `source`: `ProviderRef`

## ArtistSocialStats

Social media and platform statistics of an artist.

- `name`: `string`
- `artwork`: `ArtworkSet` (optional)
- `city`: `string` (optional)
- `country`: `string` (optional)
- `followersCount`: `number` (optional)
- `followingsCount`: `number` (optional)
- `trackCount`: `number` (optional)
- `playlistCount`: `number` (optional)
- `source`: `ProviderRef`

## PlaybackState

Current audio playback state.

- `status`: `"playing" | "paused" | "stopped"`
- `seek`: `number` - Current position in seconds
- `duration`: `number` - Total duration in seconds

## FavoriteEntry

A favorited item with a timestamp. The `ref` field contains the entity (`Track`, `AlbumRef`, or `ArtistRef`).

- `ref`: `Track | AlbumRef | ArtistRef` - The favorited entity
- `addedAtIso`: `string`

## AttributedResult

A batch of results from a specific provider.

- `providerId`: `string`
- `metadataProviderId`: `string` (optional)
- `providerName`: `string`
- `items`: `any[]` - Array of result items (`Track`, `ArtistRef`, `AlbumRef`, or `PlaylistRef` depending on the endpoint)

## StreamResolutionResult

Result of stream resolution for a track. On success, it contains candidates. On failure, it contains an error.

- `success`: `boolean`
- `candidates`: `StreamCandidate[]` (optional) - Present when `success` is `true`
- `error`: `string` (optional) - Present when `success` is `false`

## ProviderDescriptor

Metadata about a registered provider (metadata, streaming, lyrics, dashboard, etc.).

- `id`: `string`
- `kind`: `string` - Provider kind: `metadata`, `streaming`, `lyrics`, `dashboard`, etc.
- `name`: `string`
- `pluginId`: `string` (optional)

## YtdlpSearchResult

A YouTube search result from yt-dlp.

- `id`: `string` - YouTube video ID
- `title`: `string`
- `duration`: `number | null`
- `thumbnail`: `string | null`

## YtdlpStreamInfo

A resolved YouTube audio stream from yt-dlp.

- `stream_url`: `string`
- `duration`: `number | null`
- `title`: `string | null`
- `container`: `string | null`
- `codec`: `string | null`

## QueueItemStateUpdate

Partial update for a queue item status.

- `status`: `"idle" | "loading" | "success" | "error"` (optional)
- `error`: `string` (optional)

## AttributedLyrics

Lyrics from a specific lyrics provider.

- `providerId`: `string`
- `providerName`: `string`
- `lyrics`: `Lyrics`

## Lyrics

Lyrics of a track. The `type` field selects the shape: `plain` lyrics have no timing, `lineSynced` lines have `startMs` and `endMs`, `wordSynced` lines and segments have `startMs` and `endMs`, and `instrumental` has no `sections`.

- `type`: `"plain" | "lineSynced" | "wordSynced" | "instrumental"`
- `metadata`: `LyricsMetadata`
- `sections`: `LyricsSection[]` (optional) - Absent when `type` is `instrumental`

## LyricsMetadata

Information about the lyrics as a whole.

- `vocalists`: `LyricsVocalist[]` (optional)

## LyricsVocalist

A person or group who sings lines of the lyrics.

- `id`: `string` - Referenced by `LyricsLine.vocalistIds`
- `name`: `string` (optional)
- `type`: `"person" | "group"`

## LyricsSection

A group of lines, such as a verse or a chorus.

- `label`: `string` (optional) - Section header from the provider, for example `"Verse 2"`
- `lines`: `LyricsLine[]`

## LyricsLine

One line of lyrics.

- `segments`: `LyricsSegment[]` - Text of the line. In `wordSynced` lyrics, each segment is a timed word, syllable, or character
- `background`: `LyricsSegment[]` (optional) - Background vocals
- `vocalistIds`: `string[]` (optional)
- `annotations`: `LineAnnotation[]` (optional)
- `startMs`: `number` (optional) - Present in `lineSynced` and `wordSynced` lyrics
- `endMs`: `number` (optional) - Present in `lineSynced` and `wordSynced` lyrics

## LyricsSegment

A run of text in a line.

- `text`: `string`
- `ruby`: `string` (optional) - Reading shown above the whole text, for example furigana
- `startMs`: `number` (optional) - Present in `wordSynced` lyrics
- `endMs`: `number` (optional) - Present in `wordSynced` lyrics

## LineAnnotation

A translation or romanization of a whole line.

- `type`: `"translation" | "romanization"`
- `language`: `string` - BCP 47 language code
- `text`: `string`

## NavigationLocation

Location of a page in the player, in the shape of the browser `Location`.

- `href`: `string` - Full path with search string, for example `/search?q=radiohead`
- `pathname`: `string` - Path without search string, for example `/search`
- `search`: `Record<string, unknown>` - Parsed search parameters, for example `{ "q": "radiohead" }`
- `hash`: `string`

## RawViewDefinition

A view for the left sidebar, as TSX source. `Views.register` gives the format of the source.

- `id`: `string` - ID of the view. The view opens at `/plugin/bridge/<id>`. To replace a view, call `Views.register` again with the same `id`
- `title`: `string` - Text of the sidebar entry
- `icon`: `string` - Name of a Lucide icon, for example `ChartBar`
- `source`: `string` - One TSX module with the components of all routes
- `routes`: `RawViewRoute[]`

## RawViewRoute

A page of a view.

- `path`: `string` - Path in the view, for example `/` or `/track/$index`. Start a segment with `$` to make it a parameter
- `export`: `string` (optional) - Name of the export to show on this route. If `export` is not set, the default export shows

## OpenWindowRequest

Options and component params for a window opened with `Windows.open`.

- `options`: `WindowOptions` (optional) - Tauri window options, for example `title`, `width`, `height`, `resizable`, `decorations`, `transparent`, and `alwaysOnTop`
- `params`: `any` (optional) - Value passed to the component in its `params` prop

## WindowComponentSource

TSX source string for one module. Its default export is the window component. It can import only `react`, `@nuclearplayer/ui`, and `@nuclearplayer/plugin-sdk`.

The component receives these props:

- `windowId`: `string` - Window ID
- `params`: `any` - Value of `params` from `OpenWindowRequest`
- `currentWindow`: `object` - Has `send(message)`, `listen(listener)`, and `close()`. `listen` returns a function that stops the listener
- `api`: `NuclearPluginAPI` - The plugin API

## WindowOptions

Tauri window options for a window opened with `Windows.open`. All fields are optional. Sizes and positions are in logical pixels.

- `title`: `string` (optional) - Window title
- `center`: `boolean` (optional) - Center the window on the screen
- `x`: `number` (optional) - Initial distance from the left edge of the screen. Applies only when `y` is set
- `y`: `number` (optional) - Initial distance from the top edge of the screen. Applies only when `x` is set
- `width`: `number` (optional) - Initial width
- `height`: `number` (optional) - Initial height
- `minWidth`: `number` (optional) - Minimum width. Applies only when `minHeight` is set
- `minHeight`: `number` (optional) - Minimum height. Applies only when `minWidth` is set
- `maxWidth`: `number` (optional) - Maximum width. Applies only when `maxHeight` is set
- `maxHeight`: `number` (optional) - Maximum height. Applies only when `maxWidth` is set
- `preventOverflow`: `boolean | { width: number, height: number }` (optional) - Keep the new window inside the monitor work area on creation. An object sets a margin
- `resizable`: `boolean` (optional)
- `fullscreen`: `boolean` (optional)
- `focus`: `boolean` (optional) - Focus the window when it opens
- `focusable`: `boolean` (optional)
- `transparent`: `boolean` (optional)
- `maximized`: `boolean` (optional) - Open the window maximized
- `visible`: `boolean` (optional) - Show the window immediately when it opens
- `decorations`: `boolean` (optional) - Show the window borders and title bar
- `alwaysOnTop`: `boolean` (optional)
- `alwaysOnBottom`: `boolean` (optional)
- `contentProtected`: `boolean` (optional) - Stop other apps from capturing the window contents
- `skipTaskbar`: `boolean` (optional) - Do not show the window in the taskbar
- `noRedirectionBitmap`: `boolean` (optional) - Windows only. Stops a white flash before a transparent window renders
- `shadow`: `boolean` (optional) - Show a window shadow. Not supported on Linux
- `theme`: `"light" | "dark"` (optional) - Initial window theme. Defaults to the system theme. Windows and macOS only
- `titleBarStyle`: `"visible" | "transparent" | "overlay"` (optional) - Style of the title bar. macOS only
- `trafficLightPosition`: `{ x: number, y: number }` (optional) - Position of the window controls on macOS. Needs `titleBarStyle: "overlay"` and `decorations: true`
- `hiddenTitle`: `boolean` (optional) - Hide the window title. macOS only
- `tabbingIdentifier`: `string` (optional) - Group windows with the same identifier into tabs. macOS only
- `maximizable`: `boolean` (optional) - Enable the native maximize button. Defaults to `true`
- `minimizable`: `boolean` (optional) - Enable the native minimize button. Defaults to `true`
- `closable`: `boolean` (optional) - Enable the native close button. Defaults to `true`
- `visibleOnAllWorkspaces`: `boolean` (optional) - Show the window on all workspaces. Not supported on Windows
- `windowEffects`: `{ effects: string[], state?: string, radius?: number, color?: string | number[], interactive?: boolean }` (optional) - Native window effects, such as mica, acrylic, or blur. Needs `transparent: true`. Not supported on Linux
- `backgroundColor`: `string | [number, number, number] | [number, number, number, number] | { red: number, green: number, blue: number, alpha: number }` (optional) - Window background color. Windows ignores the alpha channel
- `backgroundThrottling`: `"disabled" | "throttle" | "suspend"` (optional) - Webview throttling when the window is in the background. macOS only
- `javascriptDisabled`: `boolean` (optional)
- `allowLinkPreview`: `boolean` (optional) - Show a link preview on a long press. macOS only
- `scrollBarStyle`: `"default" | "fluentOverlay"` (optional) - Native scrollbar style. `fluentOverlay` is Windows only

## HistoryTimeRange

Inclusive time range matched against each play's start time. Milliseconds since epoch.

- `from`: `number` - Start of the range in ms (inclusive)
- `to`: `number` - End of the range in ms (inclusive)

## HistoryPageRequest

Pagination parameters for `History.getEntries`.

- `limit`: `number` - Maximum number of plays to return in the page
- `offset`: `number` - Number of newest plays to skip before starting the page

## HistoryPage

One page of listening history entries with the total play count.

- `items`: `HistoryEntry[]` - Plays in the page, newest first
- `total`: `number` - Total number of recorded plays in the entire history

## HistoryEntry

One recorded play of a track.

- `playId`: `string` - ID of the play
- `title`: `string` - Track title
- `artists`: `string[]` - Artist names
- `albumTitle`: `string | null` - Album title
- `durationMs`: `number | null` - Track length in ms
- `artworkUrl`: `string | null` - Artwork URL
- `provider`: `string | null` - ID of the provider that played the track
- `providerId`: `string | null` - ID of the track at the provider
- `startedAt`: `number` - Start time in ms
- `msPlayed`: `number` - Listening time in ms, without paused time
- `endReason`: `"finished" | "skipped" | "stopped" | null` - How the play ended, or `null` if it has not ended
- `endPositionMs`: `number | null` - Track position in ms when the play ended

## TopArtist

An artist with total active listening time and play count over a time range.

- `name`: `string` - Artist name
- `artworkUrl`: `string | null` - Artwork URL
- `msPlayed`: `number` - Total active listening time in ms, excluding paused time
- `plays`: `number` - Number of plays in the range

## TopAlbum

An album with total active listening time and play count over a time range.

- `title`: `string` - Album title
- `artist`: `string` - Name of the first credited artist
- `artworkUrl`: `string | null` - Artwork URL
- `msPlayed`: `number` - Total active listening time in ms, excluding paused time
- `plays`: `number` - Number of track plays in the range

## TopTrack

A track with total active listening time and play count over a time range.

- `title`: `string` - Track title
- `artists`: `string[]` - Artist names
- `artworkUrl`: `string | null` - Artwork URL
- `msPlayed`: `number` - Total active listening time in ms, excluding paused time
- `plays`: `number` - Number of plays in the range
