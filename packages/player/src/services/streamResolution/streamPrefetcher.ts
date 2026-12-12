import type { QueueItem } from '@nuclearplayer/model';

import { useQueueStore } from '../../stores/queue/queueStore';
import { streamingHost } from '../streamingHost';
import { candidatesForTrack } from './candidateSource';

const resolveStream = async (item: QueueItem) => {
  const candidates = await candidatesForTrack(item.track);
  if (!candidates) {
    return;
  }

  const { updateItemState, updateCandidate } = useQueueStore.getState();
  updateItemState(item.id, {
    track: { ...item.track, streamCandidates: candidates },
  });

  const resolved = await streamingHost.resolveStreamForCandidate(candidates[0]);
  if (resolved) {
    updateCandidate(item.id, resolved);
  }
};

export const prefetchUpcomingStreams = async () => {
  const [item] = useQueueStore.getState().getUpcomingItems(1);
  if (item) {
    await resolveStream(item);
  }
};
