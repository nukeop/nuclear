import { invoke } from '@tauri-apps/api/core';

import {
  OTHER_TEST_WINDOW_OPTIONS,
  TEST_WINDOW_OPTIONS,
} from '../test/fixtures/windows';
import { PluginWindowsWrapper } from './plugin-windows.test-wrapper';

vi.mock('@tauri-apps/api/core', () => ({
  invoke: vi.fn(),
}));

describe('Plugin windows', () => {
  beforeEach(() => {
    PluginWindowsWrapper.reset();
  });

  it('opens the portal page in a window with a unique name and the window options of the plugin', async () => {
    PluginWindowsWrapper.nextWindowName('5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70');

    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatOpensWindows([
        { windowId: 'test-window', options: TEST_WINDOW_OPTIONS },
      ]),
    );

    expect(invoke).toHaveBeenCalledWith('windows_prepare', {
      label: '5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70',
      options: TEST_WINDOW_OPTIONS,
    });
    expect(window.open).toHaveBeenCalledWith(
      '/portal-window.html',
      '5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70',
    );
  });

  it('gives each window its own options when a plugin opens several windows at once', async () => {
    PluginWindowsWrapper.nextWindowName(
      '5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70',
      '9a2b7c4d-1e3f-4a5b-8c6d-7e8f9a0b1c2d',
    );

    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatOpensWindows([
        { windowId: 'test-window', options: TEST_WINDOW_OPTIONS },
        { windowId: 'other-test-window', options: OTHER_TEST_WINDOW_OPTIONS },
      ]),
    );

    expect(invoke).toHaveBeenCalledWith('windows_prepare', {
      label: '5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70',
      options: TEST_WINDOW_OPTIONS,
    });
    expect(invoke).toHaveBeenCalledWith('windows_prepare', {
      label: '9a2b7c4d-1e3f-4a5b-8c6d-7e8f9a0b1c2d',
      options: OTHER_TEST_WINDOW_OPTIONS,
    });
    expect(window.open).toHaveBeenCalledWith(
      '/portal-window.html',
      '5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70',
    );
    expect(window.open).toHaveBeenCalledWith(
      '/portal-window.html',
      '9a2b7c4d-1e3f-4a5b-8c6d-7e8f9a0b1c2d',
    );
  });

  it('shows the component the plugin registered for the window in the page loaded in the window', async () => {
    await PluginWindowsWrapper.mount();
    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatRegistersAndOpensWindow(
        'test-window',
      ),
    );

    await PluginWindowsWrapper.openedWindow.loadPage();

    expect(PluginWindowsWrapper.openedWindow.componentText).toBe(
      'Plugin component in test-window',
    );
  });

  it('gives the window component its window id and the parameters of open', async () => {
    await PluginWindowsWrapper.mount();
    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatRegistersAndOpensWindow(
        'test-window',
        { params: { source: 'test', count: 3 } },
      ),
    );

    await PluginWindowsWrapper.openedWindow.loadPage();

    expect(PluginWindowsWrapper.openedWindow.componentText).toBe(
      'Plugin component in test-window',
    );
    expect(PluginWindowsWrapper.openedWindow.paramsText).toBe(
      '{"source":"test","count":3}',
    );
  });

  it('gives the open window when a plugin opens a window id that is already open', async () => {
    PluginWindowsWrapper.nextWindowName('5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70');
    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatRegistersWindow('test-window'),
    );

    const firstOpen = PluginWindowsWrapper.openWindowFromPlugin('test-window');
    const secondOpen = PluginWindowsWrapper.openWindowFromPlugin('test-window');

    expect(await secondOpen).toBe(await firstOpen);
    expect(window.open).toHaveBeenCalledTimes(1);
  });

  it('delivers messages from the plugin to its window', async () => {
    await PluginWindowsWrapper.mount();
    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatRegistersWindow('test-window'),
    );
    const handle =
      await PluginWindowsWrapper.openWindowFromPlugin('test-window');
    await PluginWindowsWrapper.openedWindow.loadPage();

    await PluginWindowsWrapper.sendToWindow(handle, 'Hello window');

    expect(PluginWindowsWrapper.openedWindow.messageText).toBe('Hello window');
  });

  it('delivers messages from a window to its plugin', async () => {
    await PluginWindowsWrapper.mount();
    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatRegistersWindow('test-window'),
    );
    const handle =
      await PluginWindowsWrapper.openWindowFromPlugin('test-window');
    const received: unknown[] = [];
    handle.listen((message) => received.push(message));

    await PluginWindowsWrapper.openedWindow.loadPage();

    expect(received).toEqual(['Hello from test-window']);
  });

  it('opens a new window when the plugin opens a window id that it closed', async () => {
    PluginWindowsWrapper.nextWindowName(
      '5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70',
      '9a2b7c4d-1e3f-4a5b-8c6d-7e8f9a0b1c2d',
    );
    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatRegistersWindow('test-window'),
    );
    const handle =
      await PluginWindowsWrapper.openWindowFromPlugin('test-window');
    await PluginWindowsWrapper.openedWindow.loadPage();

    await PluginWindowsWrapper.closeFromPlugin(handle);
    await PluginWindowsWrapper.openWindowFromPlugin('test-window');

    expect(invoke).toHaveBeenCalledWith('windows_close', {
      label: '5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70',
    });
    expect(window.open).toHaveBeenLastCalledWith(
      '/portal-window.html',
      '9a2b7c4d-1e3f-4a5b-8c6d-7e8f9a0b1c2d',
    );
  });

  it('tells the plugin when the user closes its window', async () => {
    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatRegistersWindow('test-window'),
    );
    const handle =
      await PluginWindowsWrapper.openWindowFromPlugin('test-window');
    await PluginWindowsWrapper.openedWindow.loadPage();
    let closed = false;
    handle.onClose(() => {
      closed = true;
    });

    await PluginWindowsWrapper.openedWindow.close();

    expect(closed).toBe(true);
  });

  it('gives an error when the plugin sends a message to a closed window', async () => {
    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatRegistersWindow('test-window'),
    );
    const handle =
      await PluginWindowsWrapper.openWindowFromPlugin('test-window');
    await PluginWindowsWrapper.openedWindow.loadPage();

    await PluginWindowsWrapper.closeFromPlugin(handle);

    expect(() => handle.send('Hello window')).toThrow(
      new Error('Window test-window is not open'),
    );
  });

  it('closes all windows of the plugin when the plugin is disabled', async () => {
    PluginWindowsWrapper.nextWindowName(
      '5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70',
      '9a2b7c4d-1e3f-4a5b-8c6d-7e8f9a0b1c2d',
    );
    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatOpensWindows([
        { windowId: 'test-window', options: TEST_WINDOW_OPTIONS },
        { windowId: 'other-test-window', options: OTHER_TEST_WINDOW_OPTIONS },
      ]),
    );

    await PluginWindowsWrapper.disablePlugin();

    expect(invoke).toHaveBeenCalledWith('windows_close', {
      label: '5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70',
    });
    expect(invoke).toHaveBeenCalledWith('windows_close', {
      label: '9a2b7c4d-1e3f-4a5b-8c6d-7e8f9a0b1c2d',
    });
  });

  it('gives an error when a plugin opens a window id it did not register', async () => {
    await expect(
      PluginWindowsWrapper.enablePlugin(
        PluginWindowsWrapper.fixtures.pluginThatOpensUnregisteredWindow(
          'test-window',
        ),
      ),
    ).rejects.toThrow(
      new Error('No component registered for window test-window'),
    );
  });

  it('gives a transparent window a page with a transparent background', async () => {
    await PluginWindowsWrapper.mount();
    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatRegistersAndOpensWindow(
        'test-window',
        { options: { transparent: true } },
      ),
    );

    await PluginWindowsWrapper.openedWindow.loadPage();

    expect(PluginWindowsWrapper.openedWindow.pageBackground).toBe(
      'transparent',
    );
  });

  it('gives the portal page the theme of the main window', async () => {
    await PluginWindowsWrapper.mount();
    await PluginWindowsWrapper.selectBasicTheme('Aurora');

    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatRegistersAndOpensWindow(
        'test-window',
      ),
    );
    await PluginWindowsWrapper.openedWindow.loadPage();

    expect(PluginWindowsWrapper.openedWindow.themeId).toBe('nuclear:aurora');
  });

  it('gives the portal page the new theme when the theme changes in the main window', async () => {
    await PluginWindowsWrapper.mount();
    await PluginWindowsWrapper.enablePlugin(
      PluginWindowsWrapper.fixtures.pluginThatRegistersAndOpensWindow(
        'test-window',
      ),
    );
    await PluginWindowsWrapper.openedWindow.loadPage();

    await PluginWindowsWrapper.selectBasicTheme('Ember');

    expect(PluginWindowsWrapper.openedWindow.themeId).toBe('nuclear:ember');
  });
});
