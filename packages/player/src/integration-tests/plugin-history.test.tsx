import { createPluginAPI } from '../services/plugins/createPluginAPI';
import {
  PLAY,
  SUMMARY_NOW,
  TOP_ALBUMS,
  TOP_ARTISTS,
  TOP_TRACKS,
} from '../test/fixtures/history';

const commandMocks = await vi.hoisted(async () => {
  const { TauriCommandMocks } = await import('../test/utils/commandMocks');
  return new TauriCommandMocks();
});

vi.mock('../services/tauri/bindings', () => commandMocks.moduleFactory());

const history = createPluginAPI('history-test', 'History Test').History;

describe('History API', () => {
  beforeEach(() => {
    commandMocks.reset();
  });

  it('returns the requested page of plays with the total count', async () => {
    commandMocks
      .command('historyFetch')
      .mockResolvedValue({ items: [PLAY], total: 5 });

    expect(await history.getEntries({ limit: 1, offset: 2 })).toEqual({
      items: [
        {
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
        },
      ],
      total: 5,
    });
    expect(commandMocks.command('historyFetch')).toHaveBeenCalledWith({
      limit: 1,
      offset: 2,
    });
  });

  it('returns the top artists of a time range', async () => {
    commandMocks.command('historyTopArtists').mockResolvedValue(TOP_ARTISTS);

    expect(await history.getTopArtists({ from: 1000, to: 2000 }, 2)).toEqual([
      {
        name: 'Test Band',
        artworkUrl: 'https://example.com/test-band.jpg',
        msPlayed: 4_080_000,
        plays: 4,
      },
      { name: 'Guest Singer', artworkUrl: null, msPlayed: 720_000, plays: 1 },
    ]);
  });

  it('returns the top albums of a time range', async () => {
    commandMocks.command('historyTopAlbums').mockResolvedValue(TOP_ALBUMS);

    expect(await history.getTopAlbums({ from: 1000, to: 2000 }, 1)).toEqual([
      {
        title: 'Test Album',
        artist: 'Test Band',
        artworkUrl: 'https://example.com/test-album.jpg',
        msPlayed: 3_120_000,
        plays: 9,
      },
    ]);
  });

  it('returns the top tracks of a time range', async () => {
    commandMocks.command('historyTopTracks').mockResolvedValue(TOP_TRACKS);

    expect(await history.getTopTracks({ from: 1000, to: 2000 }, 2)).toEqual([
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
    ]);
  });

  describe('summary', () => {
    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['Date'] });
      vi.setSystemTime(SUMMARY_NOW);
      commandMocks
        .command('historyHourlyListeningTime')
        .mockResolvedValue({ values: [0] });
      commandMocks.command('historyTopArtists').mockResolvedValue([]);
      commandMocks.command('historyTopAlbums').mockResolvedValue([]);
      commandMocks.command('historyTopTracks').mockResolvedValue([]);
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('summarizes the total time and the top 10 artists, albums and tracks of the last 30 days', async () => {
      commandMocks
        .command('historyHourlyListeningTime')
        .mockResolvedValue({ values: [100_000_000, 48_320_000] });
      commandMocks.command('historyTopArtists').mockResolvedValue(TOP_ARTISTS);
      commandMocks.command('historyTopAlbums').mockResolvedValue(TOP_ALBUMS);
      commandMocks.command('historyTopTracks').mockResolvedValue(TOP_TRACKS);

      expect(await history.getSummary('month')).toBe(
        [
          'Last 30 days: 1d, 17h, 12m listened',
          '',
          'Top artists',
          '1. Test Band: 1h, 8m, 4 plays',
          '2. Guest Singer: 12m, 1 play',
          '',
          'Top albums',
          '1. Test Album by Test Band: 52m, 9 plays',
          '',
          'Top tracks',
          '1. Test Song by Test Band, Guest Singer: 37m, 7 plays',
          '2. Short Song by Test Band: 1m, 1 play',
        ].join('\n'),
      );
      expect(
        commandMocks.command('historyHourlyListeningTime'),
      ).toHaveBeenCalledWith({
        from: Date.parse('2026-07-01T12:00:00Z'),
        to: SUMMARY_NOW,
      });
      expect(commandMocks.command('historyTopArtists')).toHaveBeenCalledWith(
        { from: Date.parse('2026-07-01T12:00:00Z'), to: SUMMARY_NOW },
        10,
      );
    });

    it('leaves out a top list that has no entries', async () => {
      commandMocks
        .command('historyHourlyListeningTime')
        .mockResolvedValue({ values: [2_700_000] });
      commandMocks.command('historyTopAlbums').mockResolvedValue(TOP_ALBUMS);

      expect(await history.getSummary('week')).toBe(
        [
          'Last 7 days: 45m listened',
          '',
          'Top albums',
          '1. Test Album by Test Band: 52m, 9 plays',
        ].join('\n'),
      );
    });

    it('summarizes all time from the start of the epoch', async () => {
      commandMocks
        .command('historyHourlyListeningTime')
        .mockResolvedValue({ values: [3_600_000] });

      expect(await history.getSummary('all', 1)).toBe('All time: 1h listened');
      expect(commandMocks.command('historyTopAlbums')).toHaveBeenCalledWith(
        { from: 0, to: SUMMARY_NOW },
        1,
      );
    });

    it('says that there are no plays when the period has none', async () => {
      expect(await history.getSummary('year')).toBe('Last 365 days: no plays');
    });
  });
});
