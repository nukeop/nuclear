import { useQueueStore } from '../../stores/queue/queueStore';
import { errorMessage } from '../../utils/errorMessage';
import { Logger } from '../logger';
import { ItemStreamResolver } from './itemStreamResolver';

export const prefetchUpcomingStreams = async () => {
  const [item] = useQueueStore.getState().getUpcomingItems(1);
  if (!item) {
    return;
  }

  try {
    await new ItemStreamResolver(item).resolve();
  } catch (error) {
    Logger.streaming.warn(
      `Prefetch failed for '${item.track.title}': ${errorMessage(error)}`,
    );
  }
};
