import type {
  HistoryHost,
  HistoryPageRequest,
  HistorySummaryPeriod,
  HistoryTimeRange,
} from '../types/history';

export class HistoryAPI {
  #host?: HistoryHost;

  constructor(host?: HistoryHost) {
    this.#host = host;
  }

  #withHost<T>(fn: (host: HistoryHost) => T): T {
    const host = this.#host;
    if (!host) {
      throw new Error('History host not available');
    }
    return fn(host);
  }

  getEntries(page: HistoryPageRequest) {
    return this.#withHost((host) => host.getEntries(page));
  }

  getTopArtists(range: HistoryTimeRange, limit: number) {
    return this.#withHost((host) => host.getTopArtists(range, limit));
  }

  getTopAlbums(range: HistoryTimeRange, limit: number) {
    return this.#withHost((host) => host.getTopAlbums(range, limit));
  }

  getTopTracks(range: HistoryTimeRange, limit: number) {
    return this.#withHost((host) => host.getTopTracks(range, limit));
  }

  getSummary(period: HistorySummaryPeriod, limit?: number) {
    return this.#withHost((host) => host.getSummary(period, limit));
  }
}
