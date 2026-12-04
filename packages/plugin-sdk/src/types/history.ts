export type HistoryTimeRange = {
  from: number;
  to: number;
};

export type HistoryPageRequest = {
  limit: number;
  offset: number;
};

export type PlayEndReason = 'finished' | 'skipped' | 'stopped';

export type HistoryEntry = {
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

export type HistoryPage = {
  items: HistoryEntry[];
  total: number;
};

export type TopArtist = {
  name: string;
  artworkUrl: string | null;
  msPlayed: number;
  plays: number;
};

export type TopAlbum = {
  title: string;
  artist: string;
  artworkUrl: string | null;
  msPlayed: number;
  plays: number;
};

export type TopTrack = {
  title: string;
  artists: string[];
  artworkUrl: string | null;
  msPlayed: number;
  plays: number;
};

export type HistorySummaryPeriod = 'week' | 'month' | 'year' | 'all';

export type HistoryHost = {
  getEntries: (page: HistoryPageRequest) => Promise<HistoryPage>;
  getTopArtists: (
    range: HistoryTimeRange,
    limit: number,
  ) => Promise<TopArtist[]>;
  getTopAlbums: (range: HistoryTimeRange, limit: number) => Promise<TopAlbum[]>;
  getTopTracks: (range: HistoryTimeRange, limit: number) => Promise<TopTrack[]>;
  getSummary: (period: HistorySummaryPeriod, limit?: number) => Promise<string>;
};
