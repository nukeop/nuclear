import '../test/mocks/plugin-fs';

import { TEST_WINDOW_OPTIONS } from '../test/fixtures/windows';
import { WindowTemplateWrapper } from '../windowTemplate/WindowTemplate.test-wrapper';
import { PluginWindowsWrapper } from './plugin-windows.test-wrapper';

vi.mock('@tauri-apps/api/core', () => ({
  invoke: vi.fn(),
}));

describe('Plugin windows', () => {
  beforeEach(() => {
    PluginWindowsWrapper.reset();
    WindowTemplateWrapper.reset();
  });

  it('opens a window with a unique name and the window options of the plugin', async () => {
    PluginWindowsWrapper.nextWindowName('5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70');

    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatOpensWindow(
        'test-window',
        TEST_WINDOW_OPTIONS,
      ),
    );

    expect(PluginWindowsWrapper.openedWindows).toEqual([
      {
        label: '5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70',
        options: TEST_WINDOW_OPTIONS,
      },
    ]);
  });

  it('runs the window load hook of the plugin in its window', async () => {
    PluginWindowsWrapper.nextWindowName('0b7e4c2a-6f1d-4a8e-9c3b-2d5f7a1e8b94');
    await PluginWindowsWrapper.installAndEnablePlugin(
      PluginWindowsWrapper.fixtures.pluginWithWindowLoadHook('test-window'),
    );

    await WindowTemplateWrapper.startWindow(
      '0b7e4c2a-6f1d-4a8e-9c3b-2d5f7a1e8b94',
    );

    await vi.waitFor(() =>
      expect(PluginWindowsWrapper.windowLoadHook).toHaveBeenCalled(),
    );
  });
});
