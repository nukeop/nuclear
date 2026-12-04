import type { HistoryHost } from '@nuclearplayer/plugin-sdk';

import { summarize } from './history/summary';
import { commands } from './tauri/bindings';
import { rethrowAsError } from './tauri/results';

export const historyHost: HistoryHost = {
  getEntries(page) {
    return commands.historyFetch(page).catch(rethrowAsError);
  },

  getTopArtists(range, limit) {
    return commands.historyTopArtists(range, limit).catch(rethrowAsError);
  },

  getTopAlbums(range, limit) {
    return commands.historyTopAlbums(range, limit).catch(rethrowAsError);
  },

  getTopTracks(range, limit) {
    return commands.historyTopTracks(range, limit).catch(rethrowAsError);
  },

  getSummary(period, limit) {
    return summarize(historyHost, period, limit);
  },
};
