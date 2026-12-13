import type { QueueItem } from '@nuclearplayer/model';

import { useQueueStore } from '../../stores/queue/queueStore';
import { getSetting } from '../../stores/settingsStore';
import { errorMessage } from '../../utils/errorMessage';
import { Logger } from '../logger';
import { ItemStreamResolver } from './itemStreamResolver';

const prefetchStream = async (item: QueueItem) => {
  try {
    await new ItemStreamResolver(item).resolve();
  } catch (error) {
    Logger.streaming.warn(
      `Prefetch failed for '${item.track.title}': ${errorMessage(error)}`,
    );
  }
};

export const prefetchUpcomingStreams = async () => {
  const count = getSetting('core.playback.streamPrefetchCount') as number;
  const items = useQueueStore.getState().getUpcomingItems(count);
  for (const item of items) {
    await prefetchStream(item);
  }
};
