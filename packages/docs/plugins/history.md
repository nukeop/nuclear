---
description: Read the user's listening history, top lists, and listening summaries from a plugin.
---

# History

## History API for plugins

The History API gives plugins access to the user's local listening history. You can page through recorded plays, query top artists, albums, and tracks over a time range, and request plaintext listening summaries.

See [Listening history](../core-concepts/listening-history.md) and [Listening stats](../core-concepts/listening-stats.md) for how Nuclear records plays.

{% hint style="info" %}
Access listening history via `api.History.*` in your plugin's lifecycle hooks. All operations are asynchronous and return Promises.
{% endhint %}

---

## Core concepts

### History entries

`getEntries()` returns one page of recorded plays, newest first, along with the total play count.

```typescript
type HistoryPage = {
  items: HistoryEntry[];
  total: number;
};
```

History entries and top-list items use flat fields with `null` for missing values. `msPlayed` measures listening time in ms and excludes paused time. `endReason` is `'finished'`, `'skipped'`, `'stopped'`, or `null` when not recorded.

### Timestamps and time ranges

All timestamps in the History API are ms since epoch. Methods that filter by time take a `HistoryTimeRange`:

```typescript
type HistoryTimeRange = {
  from: number; // Start timestamp (inclusive)
  to: number;   // End timestamp (inclusive)
};
```

Both `from` and `to` are inclusive. Nuclear matches plays against the range using each entry's `startedAt` timestamp.

### Top lists

`getTopArtists()`, `getTopAlbums()`, and `getTopTracks()` return up to `limit` items for plays within a `HistoryTimeRange`. Results are ordered by `msPlayed` descending, with alphabetical tie breaking (`name` ascending for artists, `title` ascending for albums and tracks).

### Listening summaries

`getSummary(period, limit?)` returns a plaintext listening summary for a rolling window ending at the current timestamp:

| Period | Window |
| ------ | ------ |
| `'week'` | Last 7 days |
| `'month'` | Last 30 days |
| `'year'` | Last 365 days |
| `'all'` | From the start of history |

Each section includes up to `limit` items, defaulting to `10`. Empty sections are omitted. If there are no plays in the period, `getSummary()` returns `"<Period label>: no plays"`.

---

## Usage

{% tabs %}
{% tab title="Reading recent plays" %}
```typescript
import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';

export default {
  async onEnable(api: NuclearPluginAPI) {
    const page = await api.History.getEntries({ limit: 5, offset: 0 });
    api.Logger.info(`Showing ${page.items.length} of ${page.total} plays`);

    for (const entry of page.items) {
      api.Logger.info(`${entry.artists.join(', ')} - ${entry.title}`);
    }
  },
};
```
{% endtab %}

{% tab title="Querying top lists" %}
```typescript
import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

export default {
  async onEnable(api: NuclearPluginAPI) {
    const now = Date.now();
    const range = { from: now - THIRTY_DAYS_MS, to: now };

    const [artists, albums, tracks] = await Promise.all([
      api.History.getTopArtists(range, 5),
      api.History.getTopAlbums(range, 5),
      api.History.getTopTracks(range, 5),
    ]);

    api.Logger.info(`Top artist: ${artists[0]?.name ?? 'none'}`);
    api.Logger.info(`Top album: ${albums[0]?.title ?? 'none'}`);
    api.Logger.info(`Top track: ${tracks[0]?.title ?? 'none'}`);
  },
};
```
{% endtab %}

{% tab title="Listening summary" %}
```typescript
import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';

export default {
  async onEnable(api: NuclearPluginAPI) {
    const summary = await api.History.getSummary('month', 5);
    api.Logger.info(summary);
  },
};
```

Example output:

```text
Last 30 days: 4h 12m listened

Top artists
1. Example Quartet: 1h 15m, 9 plays
2. Placeholder Band: 54m, 4 plays

Top albums
1. Demo Album by Placeholder Band: 54m, 4 plays

Top tracks
1. Sample Song by Example Quartet: 38m, 3 plays
```
{% endtab %}
{% endtabs %}

---

## Reference

```typescript
// Reading plays
api.History.getEntries(page: HistoryPageRequest): Promise<HistoryPage>

// Top lists
api.History.getTopArtists(range: HistoryTimeRange, limit: number): Promise<TopArtist[]>
api.History.getTopAlbums(range: HistoryTimeRange, limit: number): Promise<TopAlbum[]>
api.History.getTopTracks(range: HistoryTimeRange, limit: number): Promise<TopTrack[]>

// Summaries
api.History.getSummary(period: HistorySummaryPeriod, limit?: number): Promise<string>
```

### Types

```typescript
type HistoryTimeRange = {
  from: number;
  to: number;
};

type HistoryPageRequest = {
  limit: number;
  offset: number;
};

type PlayEndReason = 'finished' | 'skipped' | 'stopped';

type HistoryEntry = {
  playId: string;
  title: string;
  artists: string[];
  albumTitle: string | null;
  durationMs: number | null;
  artworkUrl: string | null;
  provider: string | null;
  providerId: string | null;
  startedAt: number;
  msPlayed: number;
  endReason: PlayEndReason | null;
  endPositionMs: number | null;
};

type HistoryPage = {
  items: HistoryEntry[];
  total: number;
};

type TopArtist = {
  name: string;
  artworkUrl: string | null;
  msPlayed: number;
  plays: number;
};

type TopAlbum = {
  title: string;
  artist: string;
  artworkUrl: string | null;
  msPlayed: number;
  plays: number;
};

type TopTrack = {
  title: string;
  artists: string[];
  artworkUrl: string | null;
  msPlayed: number;
  plays: number;
};

type HistorySummaryPeriod = 'week' | 'month' | 'year' | 'all';

type HistoryHost = {
  getEntries: (page: HistoryPageRequest) => Promise<HistoryPage>;
  getTopArtists: (
    range: HistoryTimeRange,
    limit: number,
  ) => Promise<TopArtist[]>;
  getTopAlbums: (range: HistoryTimeRange, limit: number) => Promise<TopAlbum[]>;
  getTopTracks: (range: HistoryTimeRange, limit: number) => Promise<TopTrack[]>;
  getSummary: (period: HistorySummaryPeriod, limit?: number) => Promise<string>;
};
```

This domain is also exposed to AI agents through the [MCP server](../integrations/mcp-server.md).
