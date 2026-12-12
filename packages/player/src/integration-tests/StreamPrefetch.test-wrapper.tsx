import { waitFor } from '@testing-library/react';

import { providersHost } from '../services/providersHost';
import { useQueueStore } from '../stores/queue/queueStore';
import { setSetting } from '../stores/settingsStore';
import { useSoundStore } from '../stores/soundStore';
import { createQueueItem } from '../test/fixtures/queue';
import { StreamResolutionWrapper } from './StreamResolution.test-wrapper';

const resolvedStreamUrlOf = (title: string) => {
  const item = useQueueStore
    .getState()
    .items.find((queueItem) => queueItem.track.title === title)!;
  return item.track.streamCandidates?.[0]?.stream?.url;
};

export const StreamPrefetchWrapper = {
  async reset() {
    await setSetting('core.playback.shuffle', false);
    useQueueStore.setState({
      items: [],
      currentIndex: 0,
      playOrder: [],
      playCursor: 0,
      playNextTailId: null,
      isReady: true,
      isLoading: false,
    });
    useSoundStore.setState({
      src: null,
      status: 'stopped',
      crossfadeMs: 0,
      preload: 'auto',
      crossOrigin: '',
    });
    providersHost.clear();
    await StreamResolutionWrapper.streaming.register();
  },

  async setPrefetchCount(count: number) {
    await setSetting('core.playback.streamPrefetchCount', count);
  },

  async startPlayback(titles: string[]) {
    await StreamResolutionWrapper.startQueuePlayback(titles);
  },

  async startShuffledPlayback(titles: string[], playOrderTitles: string[]) {
    await setSetting('core.playback.shuffle', true);
    useQueueStore.setState({
      playOrder: playOrderTitles.map((title) => createQueueItem(title).id),
      playCursor: 0,
      playNextTailId: null,
    });
    await StreamResolutionWrapper.startQueuePlayback(titles);
  },

  get currentTrackTitle() {
    return useQueueStore.getState().getCurrentItem()?.track.title;
  },

  get searchedTitles() {
    return StreamResolutionWrapper.streaming.searches.requestedTitles;
  },

  async waitForSearch(title: string) {
    await StreamResolutionWrapper.streaming.waitForSearch(title);
  },

  async releaseSearch(title: string) {
    await StreamResolutionWrapper.streaming.releaseSearch(title);
  },

  async findResolvedStreamUrl(title: string) {
    await waitFor(() => {
      expect(resolvedStreamUrlOf(title)).toBeDefined();
    });
    return resolvedStreamUrlOf(title);
  },
};
