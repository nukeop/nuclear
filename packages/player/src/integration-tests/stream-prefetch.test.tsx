import { vi } from 'vitest';

import { StreamPrefetchWrapper } from './StreamPrefetch.test-wrapper';

vi.mock('@tauri-apps/api/core', () => ({
  invoke: vi.fn().mockResolvedValue(9100),
}));

describe('Stream Prefetch Integration', () => {
  beforeEach(async () => {
    await StreamPrefetchWrapper.reset();
  });

  it('resolves streams for the upcoming tracks while the current track plays', async () => {
    await StreamPrefetchWrapper.setPrefetchCount(1);
    await StreamPrefetchWrapper.startPlayback(['Track 1', 'Track 2']);

    await StreamPrefetchWrapper.releaseSearch('Track 2');

    expect(StreamPrefetchWrapper.currentTrackTitle).toBe('Track 1');
    expect(await StreamPrefetchWrapper.findResolvedStreamUrl('Track 2')).toBe(
      'https://example.com/Track 2 stream.mp3',
    );
  });

  it('resolves a number of tracks controlled by the prefetch setting', async () => {
    await StreamPrefetchWrapper.setPrefetchCount(2);
    await StreamPrefetchWrapper.startPlayback([
      'Track 1',
      'Track 2',
      'Track 3',
      'Track 4',
    ]);

    await StreamPrefetchWrapper.releaseSearch('Track 2');
    await StreamPrefetchWrapper.releaseSearch('Track 3');
    await StreamPrefetchWrapper.findResolvedStreamUrl('Track 3');

    expect(StreamPrefetchWrapper.searchedTitles).toEqual([
      'Track 1',
      'Track 2',
      'Track 3',
    ]);
  });

  it('resolves upcoming tracks in the shuffled play order when shuffle is on', async () => {
    await StreamPrefetchWrapper.setPrefetchCount(2);
    await StreamPrefetchWrapper.startShuffledPlayback(
      ['Track 1', 'Track 2', 'Track 3', 'Track 4'],
      ['Track 1', 'Track 4', 'Track 2', 'Track 3'],
    );

    await StreamPrefetchWrapper.releaseSearch('Track 4');
    await StreamPrefetchWrapper.releaseSearch('Track 2');
    await StreamPrefetchWrapper.findResolvedStreamUrl('Track 2');

    expect(StreamPrefetchWrapper.searchedTitles).toEqual([
      'Track 1',
      'Track 4',
      'Track 2',
    ]);
  });

  it('resolves upcoming tracks one at a time', async () => {
    await StreamPrefetchWrapper.setPrefetchCount(2);
    await StreamPrefetchWrapper.startPlayback([
      'Track 1',
      'Track 2',
      'Track 3',
    ]);

    await StreamPrefetchWrapper.waitForSearch('Track 2');
    expect(StreamPrefetchWrapper.searchedTitles).toEqual([
      'Track 1',
      'Track 2',
    ]);

    await StreamPrefetchWrapper.releaseSearch('Track 2');
    await StreamPrefetchWrapper.waitForSearch('Track 3');
    expect(StreamPrefetchWrapper.searchedTitles).toEqual([
      'Track 1',
      'Track 2',
      'Track 3',
    ]);
  });
});
