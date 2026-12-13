import without from 'lodash-es/without';

import type { QueueItem, StreamCandidate } from '@nuclearplayer/model';

import { useQueueStore } from '../../stores/queue/queueStore';
import { hasActiveStreamingProvider, streamingHost } from '../streamingHost';
import { candidatesForTrack } from './candidateSource';

export class StreamResolutionError extends Error {
  constructor(readonly errorKey: string) {
    super(errorKey);
  }
}

export class ItemStreamResolver {
  constructor(
    private readonly item: QueueItem,
    private readonly signal = new AbortController().signal,
  ) {}

  async resolve(): Promise<StreamCandidate> {
    if (!hasActiveStreamingProvider()) {
      throw new StreamResolutionError('streaming:errors.noProviderAvailable');
    }

    const candidates = await candidatesForTrack(this.item.track);
    this.signal.throwIfAborted();
    if (!candidates) {
      throw new StreamResolutionError('streaming:errors.noCandidatesFound');
    }

    useQueueStore.getState().updateItemState(this.item.id, {
      track: { ...this.item.track, streamCandidates: candidates },
    });
    return this.tryCandidatesInOrder(candidates);
  }

  private async tryCandidatesInOrder(
    candidates: StreamCandidate[],
  ): Promise<StreamCandidate> {
    const candidate = candidates.find((current) => !current.failed);
    if (!candidate) {
      throw new StreamResolutionError('streaming:errors.allCandidatesFailed');
    }

    const resolved = await streamingHost.resolveStreamForCandidate(candidate);
    this.signal.throwIfAborted();
    if (!resolved) {
      throw new StreamResolutionError('streaming:errors.noProviderAvailable');
    }

    if (resolved.failed) {
      useQueueStore.getState().removeCandidate(this.item.id, candidate.id);
      return this.tryCandidatesInOrder(without(candidates, candidate));
    }

    useQueueStore.getState().updateCandidate(this.item.id, resolved);
    return resolved;
  }
}
