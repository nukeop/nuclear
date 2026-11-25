import { invoke } from '@tauri-apps/api/core';

import type { NuclearPlugin } from '@nuclearplayer/plugin-sdk';

import { createPluginAPI } from '../services/plugins/createPluginAPI';
import { usePluginStore } from '../stores/pluginStore';
import { NuclearPluginBuilder } from '../test/builders/NuclearPluginBuilder';
import { PluginStateBuilder } from '../test/builders/PluginStateBuilder';
import { mockUuid } from '../test/utils/mockUuid';

const PLUGIN_ID = 'test-plugin';
const PLUGIN_NAME = 'Test Plugin';

type OpenWindowArgs = {
  label: string;
  options: Record<string, unknown>;
};

export const PluginWindowsWrapper = {
  reset() {
    usePluginStore.setState({ plugins: {} });
    mockUuid.reset();
    vi.mocked(invoke).mockReset();
    vi.mocked(invoke).mockResolvedValue(null);
  },

  nextWindowName(name: string) {
    mockUuid.willReturn(name);
  },

  async enablePlugin(plugin: NuclearPlugin) {
    usePluginStore.setState({
      plugins: {
        [PLUGIN_ID]: new PluginStateBuilder()
          .withId(PLUGIN_ID)
          .withDisplayName(PLUGIN_NAME)
          .withInstance(plugin)
          .withApi(createPluginAPI(PLUGIN_ID, PLUGIN_NAME))
          .build(),
      },
    });
    await usePluginStore.getState().enablePlugin(PLUGIN_ID);
  },

  get openedWindows() {
    return vi
      .mocked(invoke)
      .mock.calls.filter(([command]) => command === 'windows_open')
      .map(([, args]) => args as OpenWindowArgs);
  },

  fixtures: {
    pluginThatOpensWindow(windowId: string, options: Record<string, unknown>) {
      return new NuclearPluginBuilder()
        .withOnEnable(async (api) => {
          await api.Windows.open(windowId, { options });
        })
        .build();
    },
  },
};
