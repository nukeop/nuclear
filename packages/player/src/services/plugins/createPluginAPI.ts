import { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';

import { dashboardHost } from '../../services/dashboardHost';
import { discoveryHost } from '../../services/discoveryHost';
import { eventBus } from '../../services/eventBus';
import { favoritesHost } from '../../services/favoritesHost';
import { historyHost } from '../../services/historyHost';
import { httpHost } from '../../services/httpHost';
import { createLoggerHost } from '../../services/loggerHost';
import { lyricsHost } from '../../services/lyricsHost';
import { metadataHost } from '../../services/metadataHost';
import { navigationHost } from '../../services/navigationHost';
import { playbackHost } from '../../services/playbackHost';
import { playlistsHost } from '../../services/playlistsHost';
import { providersHost } from '../../services/providersHost';
import { queueHost } from '../../services/queueHost';
import { createPluginSettingsHost } from '../../services/settingsHost';
import { shellHost } from '../../services/shellHost';
import { streamingHost } from '../../services/streamingHost';
import { createViewsHost } from '../../services/viewsHost';
import { widgetRegistry } from '../../services/widgetRegistry';
import { createWindowsHost } from '../../services/windows/windowsHost';
import { ytdlpHost } from '../../services/ytdlpHost';

export const createPluginAPI = (
  pluginId: string,
  displayName: string,
): NuclearPluginAPI => {
  const api: NuclearPluginAPI = new NuclearPluginAPI({
    settingsHost: createPluginSettingsHost(pluginId, displayName),
    queueHost,
    providersHost,
    streamingHost,
    metadataHost,
    httpHost,
    ytdlpHost,
    favoritesHost,
    playbackHost,
    playlistsHost,
    dashboardHost,
    discoveryHost,
    eventsHost: eventBus,
    shellHost,
    lyricsHost,
    navigationHost,
    viewsHost: createViewsHost(pluginId, displayName, () => api),
    windowsHost: createWindowsHost(pluginId, () => api),
    historyHost,
    widgetRegistry,
    pluginId,
    loggerHost: createLoggerHost(pluginId),
  });
  return api;
};
