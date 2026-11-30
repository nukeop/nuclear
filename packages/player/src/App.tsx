import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRouter, RouterProvider } from '@tanstack/react-router';
import { platform } from '@tauri-apps/plugin-os';
import { FC, useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';

import { i18n } from '@nuclearplayer/i18n';
import { Platform, PlatformProvider } from '@nuclearplayer/ui';

import { WindowPortals } from './components/WindowPortals';
import { useYtdlpDownload } from './hooks/useYtdlpDownload';
import { routeTree } from './routeTree.gen';
import { mountNavigationRouter } from './services/navigationHost';

const router = createRouter({ routeTree });
const defaultQueryClient = new QueryClient();

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

type AppProps = {
  routerProp?: typeof router;
  queryClientProp?: QueryClient;
};

const App: FC<AppProps> = ({ routerProp, queryClientProp }) => {
  useYtdlpDownload();
  const activeRouter = routerProp ?? router;
  useEffect(() => {
    mountNavigationRouter(activeRouter);
  }, [activeRouter]);

  return (
    <PlatformProvider platform={platform() as Platform}>
      <I18nextProvider i18n={i18n}>
        <QueryClientProvider client={queryClientProp ?? defaultQueryClient}>
          <RouterProvider router={activeRouter} />
          <WindowPortals />
        </QueryClientProvider>
      </I18nextProvider>
    </PlatformProvider>
  );
};

export default App;
