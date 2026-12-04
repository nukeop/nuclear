import { dispatch } from '../services/bridge/bridgeDispatcher';
import { SUMMARY_NOW, TOP_ARTISTS } from '../test/fixtures/history';

const commandMocks = await vi.hoisted(async () => {
  const { TauriCommandMocks } = await import('../test/utils/commandMocks');
  return new TauriCommandMocks();
});

vi.mock('../services/tauri/bindings', () => commandMocks.moduleFactory());

describe('History API in MCP', () => {
  beforeEach(() => {
    commandMocks.reset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns the top artists of the range and limit that the AI asks for', async () => {
    commandMocks
      .command('historyTopArtists')
      .mockResolvedValue(TOP_ARTISTS.slice(1));

    expect(
      await dispatch('History.getTopArtists', {
        range: { from: 1000, to: 2000 },
        limit: 1,
      }),
    ).toEqual([
      { name: 'Guest Singer', artworkUrl: null, msPlayed: 720_000, plays: 1 },
    ]);
    expect(commandMocks.command('historyTopArtists')).toHaveBeenCalledWith(
      { from: 1000, to: 2000 },
      1,
    );
  });

  it('returns the summary of the period and limit that the AI asks for', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(SUMMARY_NOW);
    commandMocks
      .command('historyHourlyListeningTime')
      .mockResolvedValue({ values: [2_700_000] });
    commandMocks.command('historyTopArtists').mockResolvedValue([]);
    commandMocks.command('historyTopAlbums').mockResolvedValue([]);
    commandMocks.command('historyTopTracks').mockResolvedValue([]);

    expect(
      await dispatch('History.getSummary', { period: 'week', limit: 2 }),
    ).toBe('Last 7 days: 45m listened');
    expect(commandMocks.command('historyTopArtists')).toHaveBeenCalledWith(
      { from: Date.parse('2026-07-24T12:00:00Z'), to: SUMMARY_NOW },
      2,
    );
  });
});
