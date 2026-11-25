import { PluginWindowsWrapper } from './plugin-windows.test-wrapper';

vi.mock('@tauri-apps/api/core', () => ({
  invoke: vi.fn(),
}));

const WINDOW_OPTIONS = {
  title: 'Test window',
  width: 360,
  height: 120,
  resizable: false,
  decorations: false,
  alwaysOnTop: true,
};

describe('Plugin windows', () => {
  beforeEach(() => {
    PluginWindowsWrapper.reset();
  });

  it('opens a window with a unique name and the window options of the plugin', async () => {
    PluginWindowsWrapper.nextWindowName('5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70');

    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatOpensWindow(
        'test-window',
        WINDOW_OPTIONS,
      ),
    );

    expect(PluginWindowsWrapper.openedWindows).toEqual([
      {
        label: '5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70',
        options: WINDOW_OPTIONS,
      },
    ]);
  });
});
