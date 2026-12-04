import type {
  HistoryEntry_Serialize,
  TopAlbum_Serialize,
  TopArtist_Serialize,
  TopTrack_Serialize,
} from '../../services/tauri/bindings';

export const SUMMARY_NOW = Date.parse('2026-07-31T12:00:00Z');

export const PLAY: HistoryEntry_Serialize = {
  playId: 'play-1',
  title: 'Test Song',
  artists: ['Test Band', 'Guest Singer'],
  albumTitle: 'Test Album',
  durationMs: 180_000,
  artworkUrl: 'https://example.com/test-song.jpg',
  provider: 'test',
  providerId: 'track-1',
  startedAt: 1_783_771_200_000,
  msPlayed: 180_000,
  endReason: 'finished',
  endPositionMs: 180_000,
};

export const TOP_ARTISTS: TopArtist_Serialize[] = [
  {
    name: 'Test Band',
    artworkUrl: 'https://example.com/test-band.jpg',
    msPlayed: 4_080_000,
    plays: 4,
  },
  { name: 'Guest Singer', artworkUrl: null, msPlayed: 720_000, plays: 1 },
];

export const TOP_ALBUMS: TopAlbum_Serialize[] = [
  {
    title: 'Test Album',
    artist: 'Test Band',
    artworkUrl: 'https://example.com/test-album.jpg',
    msPlayed: 3_120_000,
    plays: 9,
  },
];

export const TOP_TRACKS: TopTrack_Serialize[] = [
  {
    title: 'Test Song',
    artists: ['Test Band', 'Guest Singer'],
    artworkUrl: 'https://example.com/test-song.jpg',
    msPlayed: 2_220_000,
    plays: 7,
  },
  {
    title: 'Short Song',
    artists: ['Test Band'],
    artworkUrl: null,
    msPlayed: 45_000,
    plays: 1,
  },
];
