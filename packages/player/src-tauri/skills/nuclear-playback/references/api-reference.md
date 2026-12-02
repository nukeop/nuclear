# Nuclear Playback API Reference

This file lists the methods in the `Queue` and `Playback` domains. Call `describe_type` to inspect any complex type.

## Queue

Manage the playback queue: add, remove, and reorder tracks, and navigate the queue.

| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `Queue.getQueue` | (none) | `Queue` | Get the current queue state: the items, the current item, and the play order. |
| `Queue.getCurrentItem` | (none) | `QueueItem \| undefined` | Get the current queue item. |
| `Queue.addToQueue` | `tracks: Track[]` | `void` | Add tracks to the end of the queue. |
| `Queue.addNext` | `tracks: Track[]` | `void` | Insert tracks immediately after the current item. |
| `Queue.addAt` | `tracks: Track[], index: number` | `void` | Insert tracks at a specific position. |
| `Queue.removeByIds` | `ids: string[]` | `void` | Remove items from the queue by their IDs. |
| `Queue.removeByIndices` | `indices: number[]` | `void` | Remove items from the queue by their indices. |
| `Queue.clearQueue` | (none) | `void` | Remove all items from the queue. |
| `Queue.reorder` | `fromIndex: number, toIndex: number` | `void` | Move a queue item from one position to another. |
| `Queue.goToNext` | (none) | `void` | Skip to the next item. |
| `Queue.goToPrevious` | (none) | `void` | Move back to the previous item. |
| `Queue.goToIndex` | `index: number` | `void` | Jump to a specific position in the queue. |
| `Queue.goToId` | `id: string` | `void` | Jump to a specific queue item by its ID. |
| `Queue.updateItemState` | `id: string, updates: QueueItemStateUpdate` | `void` | Update the loading status of a queue item. |

## Playback

Control audio playback state, transport, and seeking.

| Method | Params | Returns | Description |
|--------|--------|---------|-------------|
| `Playback.getState` | (none) | `PlaybackState` | Get the current playback state (`status`, `seek`, `duration`). |
| `Playback.play` | (none) | `void` | Start or resume playback. |
| `Playback.pause` | (none) | `void` | Pause playback. |
| `Playback.stop` | (none) | `void` | Stop playback and reset the position. |
| `Playback.toggle` | (none) | `void` | Toggle between play and pause. |
| `Playback.seekTo` | `seconds: number` | `void` | Seek to a position in seconds. |
| `Playback.getVolume` | (none) | `number` | Get the volume level (`0` to `1`). |
| `Playback.setVolume` | `volume: number` | `void` | Set the volume level (`0` to `1`, where `0` is silent and `1` is full volume). |
| `Playback.isMuted` | (none) | `boolean` | Check whether audio output is muted. |
| `Playback.setMuted` | `muted: boolean` | `void` | Mute or unmute audio output. |
| `Playback.isShuffleEnabled` | (none) | `boolean` | Check whether shuffle is enabled. |
| `Playback.setShuffleEnabled` | `enabled: boolean` | `void` | Enable or disable shuffle. |
| `Playback.getRepeatMode` | (none) | `"off" \| "all" \| "one"` | Get the repeat mode: `"off"` (no repeat), `"all"` (repeat the queue), or `"one"` (repeat the current track). |
| `Playback.setRepeatMode` | `mode: "off" \| "all" \| "one"` | `void` | Set the repeat mode: `"off"` (no repeat), `"all"` (repeat the queue), or `"one"` (repeat the current track). |
