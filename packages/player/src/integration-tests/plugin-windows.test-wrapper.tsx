import { invoke } from '@tauri-apps/api/core';

import type { NuclearPlugin } from '@nuclearplayer/plugin-sdk';

import { usePluginStore } from '../stores/pluginStore';
import { NuclearPluginBuilder } from '../test/builders/NuclearPluginBuilder';
import { pluginSourceWithWindowLoadHook } from '../test/fixtures/windows';
import { PluginFsMock } from '../test/mocks/plugin-fs';
import { mockUuid } from '../test/utils/mockUuid';
import { seedPlugin, seedPluginFromFolder } from '../test/utils/seedPlugins';
import { AppData, createPluginFolder } from '../test/utils/testPluginFolder';

const PLUGIN_ID = 'test-plugin';
const PLUGIN_NAME = 'Test Plugin';

type OpenWindowArgs = {
  label: string;
  options: Record<string, unknown>;
};

const windowLoadHook = vi.fn();

export const PluginWindowsWrapper = {
  reset() {
    PluginFsMock.reset();
    usePluginStore.setState({ plugins: {} });
    mockUuid.reset();
    vi.mocked(invoke).mockReset();
    vi.mocked(invoke).mockResolvedValue(null);
    vi.stubGlobal('testPluginWindowLoadHook', windowLoadHook);
  },

  nextWindowName(name: string) {
    mockUuid.willReturn(name);
  },

  async enablePlugin(plugin: NuclearPlugin) {
    await seedPlugin({
      id: PLUGIN_ID,
      displayName: PLUGIN_NAME,
      instance: plugin,
    });
    await usePluginStore.getState().enablePlugin(PLUGIN_ID);
  },

  async installAndEnablePlugin(source: string) {
    createPluginFolder(`${AppData}/plugins/${PLUGIN_ID}`, {
      id: PLUGIN_ID,
      displayName: PLUGIN_NAME,
      main: 'index.js',
      source,
    });
    await seedPluginFromFolder({ id: PLUGIN_ID, displayName: PLUGIN_NAME });
    await usePluginStore.getState().enablePlugin(PLUGIN_ID);
  },

  get openedWindows() {
    return vi
      .mocked(invoke)
      .mock.calls.filter(([command]) => command === 'windows_open')
      .map(([, args]) => args as OpenWindowArgs);
  },

  get windowLoadHook() {
    return windowLoadHook;
  },

  fixtures: {
    pluginThatOpensWindow(windowId: string, options: Record<string, unknown>) {
      return new NuclearPluginBuilder()
        .withOnEnable(async (api) => {
          await api.Windows.open(windowId, { options });
        })
        .build();
    },

    pluginWithWindowLoadHook(windowId: string) {
      return pluginSourceWithWindowLoadHook(windowId);
    },
  },
};
