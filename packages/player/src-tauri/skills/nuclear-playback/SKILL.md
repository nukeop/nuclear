---
name: nuclear-playback
description: Control playback and edit the queue in Nuclear through MCP tools. Use this skill when a user asks to play, pause, stop, seek, skip, change volume, mute, toggle shuffle or repeat, or add, remove, reorder, or inspect queue items.
---

# Playback and Queue

This skill covers the `Queue` and `Playback` domains. The `nuclear` skill explains the four MCP tools and the discovery workflow. Call `describe_type` to inspect any type definition.

## Recipes

### Control playback

Call `Playback` transport methods to control audio playback:

```
call { method: "Playback.play" }
call { method: "Playback.pause" }
call { method: "Playback.toggle" }
call { method: "Playback.stop" }
call { method: "Playback.seekTo", params: { seconds: 90 } }
call { method: "Playback.getState" }
```

`Playback.getState` returns `{ status, seek, duration }`. The value of `status` is `"playing"`, `"paused"`, or `"stopped"`. The unit of `seek` and `duration` is seconds.

### Set volume, shuffle, and repeat

Call `Playback` state methods to read or change volume, mute, shuffle, and repeat:

```
call { method: "Playback.getVolume" }
call { method: "Playback.setVolume", params: { volume: 0.5 } }
call { method: "Playback.isMuted" }
call { method: "Playback.setMuted", params: { muted: true } }
call { method: "Playback.isShuffleEnabled" }
call { method: "Playback.setShuffleEnabled", params: { enabled: true } }
call { method: "Playback.getRepeatMode" }
call { method: "Playback.setRepeatMode", params: { mode: "all" } }
```

The `volume` parameter is a number from `0` (silent) to `1` (full volume). The `mode` parameter for `Playback.setRepeatMode` is `"off"`, `"all"` (repeat the queue), or `"one"` (repeat the current track).

With shuffle on, each queue item plays one time before any item plays again. `Queue.goToPrevious` moves to the item that played before. The sequence of items in `Queue.getQueue` does not change.

### Inspect and navigate the queue

Call `Queue.getQueue` to read the queue state. Call `Queue.getCurrentItem` to get only the current item:

```
call { method: "Queue.getQueue" }
call { method: "Queue.getCurrentItem" }
```

`Queue.getQueue` returns `{ items, currentIndex, playOrder }`. Each item has an `id`, a `track`, and a `status`. `currentIndex` is the position of the current item in `items`.

`playOrder` has `{ itemIds, currentIndex }`. `itemIds` lists every queue item ID in play sequence. `playOrder.currentIndex` is the position of the current item in `itemIds`. The IDs after it are the items that play next. With shuffle on, use `playOrder` instead of `currentIndex + 1` to find the next item.

Call `Queue.goToNext`, `Queue.goToPrevious`, `Queue.goToIndex`, or `Queue.goToId` to change the current item:

```
call { method: "Queue.goToNext" }
call { method: "Queue.goToPrevious" }
call { method: "Queue.goToIndex", params: { index: 0 } }
call { method: "Queue.goToId", params: { id: "item-id" } }
```

### Edit the queue

Call `Queue.addToQueue` to append `Track` objects to the end of the queue. Call `Queue.addNext` to insert tracks immediately after the current item. Call `Queue.addAt` to insert tracks at a specific index.

```
call { method: "Queue.addToQueue", params: { tracks: [<Track objects>] } }
call { method: "Queue.addNext", params: { tracks: [<Track objects>] } }
call { method: "Queue.addAt", params: { tracks: [<Track objects>], index: 0 } }
```

Call `Queue.reorder` to move an item. Call `Queue.removeByIds` or `Queue.removeByIndices` to remove items. Call `Queue.clearQueue` to empty the queue.

```
call { method: "Queue.reorder", params: { fromIndex: 2, toIndex: 0 } }
call { method: "Queue.removeByIds", params: { ids: ["item-id"] } }
call { method: "Queue.removeByIndices", params: { indices: [0, 1] } }
call { method: "Queue.clearQueue" }
```

## Reference

For all methods in `Queue` and `Playback`, see [api-reference.md](references/api-reference.md).
