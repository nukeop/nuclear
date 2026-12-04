import { DashboardAPIMeta } from './dashboard.meta';
import { FavoritesAPIMeta } from './favorites.meta';
import { HistoryAPIMeta } from './history.meta';
import { LyricsAPIMeta } from './lyrics.meta';
import { MetadataAPIMeta } from './metadata.meta';
import { NavigationAPIMeta } from './navigation.meta';
import { PlaybackAPIMeta } from './playback.meta';
import { PlaylistsAPIMeta } from './playlists.meta';
import { ProvidersAPIMeta } from './providers.meta';
import { QueueAPIMeta } from './queue.meta';
import { SettingsAPIMeta } from './settings.meta';
import { ViewsAPIMeta } from './views.meta';
import { WindowsAPIMeta } from './windows.meta';

export type ParamMeta = {
  name: string;
  type: string;
};

export type MethodMeta = {
  name: string;
  description: string;
  params: ParamMeta[];
  returns: string;
};

export type DomainMeta = {
  description: string;
  methods: Record<string, MethodMeta>;
};

export type ApiMeta = Record<string, DomainMeta>;

export const apiMeta: ApiMeta = {
  Queue: QueueAPIMeta,
  Playback: PlaybackAPIMeta,
  Settings: SettingsAPIMeta,
  Metadata: MetadataAPIMeta,
  Favorites: FavoritesAPIMeta,
  Playlists: PlaylistsAPIMeta,
  Dashboard: DashboardAPIMeta,
  Providers: ProvidersAPIMeta,
  Lyrics: LyricsAPIMeta,
  Navigation: NavigationAPIMeta,
  Views: ViewsAPIMeta,
  Windows: WindowsAPIMeta,
  History: HistoryAPIMeta,
};
