import { QueryClient } from '@tanstack/react-query';
import { createMemoryHistory, createRouter } from '@tanstack/react-router';
import { invoke } from '@tauri-apps/api/core';
import {
  act,
  render,
  RenderResult,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import last from 'lodash-es/last';

import type {
  NuclearPlugin,
  OpenWindowRequest,
  WindowHandle,
  WindowOptions,
} from '@nuclearplayer/plugin-sdk';

import App from '../App';
import { routeTree } from '../routeTree.gen';
import { dispatch } from '../services/bridge/bridgeDispatcher';
import { usePluginStore } from '../stores/pluginStore';
import { useQueueStore } from '../stores/queue/queueStore';
import { useWindowsStore } from '../stores/windowsStore';
import { NuclearPluginBuilder } from '../test/builders/NuclearPluginBuilder';
import { createQueueItem } from '../test/fixtures/queue';
import { TestWindowComponent } from '../test/fixtures/windows';
import { mockUuid } from '../test/utils/mockUuid';
import { seedPlugin } from '../test/utils/seedPlugins';
import { windowOpenMock } from '../test/utils/windowOpenMock';
import { ThemesWrapper } from '../views/Themes/Themes.test-wrapper';

type WindowToOpen = {
  windowId: string;
  options: WindowOptions;
};

const user = userEvent.setup();

export const PluginWindowsWrapper = {
  reset() {
    usePluginStore.setState({ plugins: {} });
    useWindowsStore.setState({ windows: [], components: [] });
    mockUuid.reset();
    vi.mocked(invoke).mockReset();
    vi.mocked(invoke).mockResolvedValue(null);
    windowOpenMock.reset();
  },

  async selectBasicTheme(name: string) {
    await user.click(
      await screen.findByRole('button', { name: 'Preferences' }),
    );
    await user.click(await screen.findByRole('button', { name: 'Themes' }));
    await ThemesWrapper.selectBasicTheme(name);
  },

  async mount(): Promise<RenderResult> {
    const history = createMemoryHistory({ initialEntries: ['/dashboard'] });
    const router = createRouter({ routeTree, history });
    const component = render(
      <App routerProp={router} queryClientProp={new QueryClient()} />,
    );
    await screen.findByTestId('player-workspace-main');
    return component;
  },

  initQueue(...titles: string[]) {
    useQueueStore.setState({
      items: titles.map(createQueueItem),
      currentIndex: 0,
      isReady: true,
      isLoading: false,
    });
  },

  nextWindowName(...names: string[]) {
    mockUuid.willReturn(...names);
  },

  async enablePlugin(plugin: NuclearPlugin) {
    await seedPlugin({
      id: 'test-plugin',
      displayName: 'Test Plugin',
      instance: plugin,
    });
    await usePluginStore.getState().enablePlugin('test-plugin');
  },

  async disablePlugin() {
    await act(async () =>
      usePluginStore.getState().disablePlugin('test-plugin'),
    );
  },

  openWindowFromPlugin(windowId: string) {
    return usePluginStore
      .getState()
      .plugins['test-plugin'].api!.Windows.open(windowId, {});
  },

  async sendToWindow(handle: WindowHandle, message: string) {
    await act(async () => handle.send(message));
  },

  async closeFromPlugin(handle: WindowHandle) {
    await act(async () => handle.close());
  },

  async sendFromAgent(windowId: string, message: string) {
    await act(async () => dispatch('Windows.send', { windowId, message }));
  },

  openedWindow: {
    async loadPage() {
      await act(async () => last(windowOpenMock.openedWindows)!.load());
    },

    async close() {
      await act(async () => last(windowOpenMock.openedWindows)!.close());
    },

    get componentText() {
      const { document } = last(windowOpenMock.openedWindows)!;
      return within(document.body).getByTestId('window-component').textContent;
    },

    get greetingText() {
      const { document } = last(windowOpenMock.openedWindows)!;
      return within(document.body).getByTestId('greeting').textContent;
    },

    get messageBoardText() {
      const { document } = last(windowOpenMock.openedWindows)!;
      return within(document.body).getByTestId('message-board').textContent;
    },

    async findNowPlayingText() {
      const { document } = last(windowOpenMock.openedWindows)!;
      const nowPlaying = await waitFor(() =>
        within(document.body).getByTestId('now-playing'),
      );
      return nowPlaying.textContent;
    },

    get paramsText() {
      const { document } = last(windowOpenMock.openedWindows)!;
      return within(document.body).getByTestId('window-params').textContent;
    },

    get messageText() {
      const { document } = last(windowOpenMock.openedWindows)!;
      return within(document.body).getByTestId('window-message').textContent;
    },

    get pageBackground() {
      const { document } = last(windowOpenMock.openedWindows)!;
      return document.body.style.background;
    },

    get themeId() {
      const { document } = last(windowOpenMock.openedWindows)!;
      return document.documentElement.getAttribute('data-theme-id');
    },
  },

  fixtures: {
    pluginThatOpensWindows(windows: WindowToOpen[]) {
      return new NuclearPluginBuilder()
        .withOnEnable(async (api) => {
          windows.forEach(({ windowId }) =>
            api.Windows.register(windowId, TestWindowComponent),
          );
          await Promise.all(
            windows.map(({ windowId, options }) =>
              api.Windows.open(windowId, { options }),
            ),
          );
        })
        .build();
    },

    pluginThatRegistersWindow(windowId: string) {
      return new NuclearPluginBuilder()
        .withOnEnable((api) => {
          api.Windows.register(windowId, TestWindowComponent);
        })
        .build();
    },

    pluginThatOpensUnregisteredWindow(windowId: string) {
      return new NuclearPluginBuilder()
        .withOnEnable(async (api) => {
          await api.Windows.open(windowId, {});
        })
        .build();
    },

    pluginThatRegistersAndOpensWindow(
      windowId: string,
      request: OpenWindowRequest = {},
    ) {
      return new NuclearPluginBuilder()
        .withOnEnable(async (api) => {
          api.Windows.register(windowId, TestWindowComponent);
          await api.Windows.open(windowId, request);
        })
        .build();
    },
  },
};
