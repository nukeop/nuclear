import { invoke } from '@tauri-apps/api/core';

import { dispatch } from '../services/bridge/bridgeDispatcher';
import {
  RAW_GREETING_WINDOW,
  RAW_MESSAGE_BOARD_WINDOW,
  RAW_NOW_PLAYING_WINDOW,
} from '../test/fixtures/windows';
import { PluginWindowsWrapper } from './plugin-windows.test-wrapper';

vi.mock('@tauri-apps/api/core', () => ({
  invoke: vi.fn(),
}));

describe('Windows from agents', () => {
  beforeEach(() => {
    PluginWindowsWrapper.reset();
  });

  it('shows the component that the agent registered as TSX source in the page loaded in the window', async () => {
    await PluginWindowsWrapper.mount();

    await dispatch('Windows.register', RAW_GREETING_WINDOW);
    await dispatch('Windows.open', {
      windowId: 'greeting',
      request: { params: { name: 'Kurara' } },
    });
    await PluginWindowsWrapper.openedWindow.loadPage();

    expect(PluginWindowsWrapper.openedWindow.greetingText).toBe(
      'Hello Kurara from greeting',
    );
  });

  it('gives the component that the agent registered the API of the player', async () => {
    PluginWindowsWrapper.initQueue('Paranoid Android', 'Karma Police');
    await PluginWindowsWrapper.mount();

    await dispatch('Windows.register', RAW_NOW_PLAYING_WINDOW);
    await dispatch('Windows.open', { windowId: 'now-playing', request: {} });
    await PluginWindowsWrapper.openedWindow.loadPage();

    expect(await PluginWindowsWrapper.openedWindow.findNowPlayingText()).toBe(
      'Now playing Paranoid Android',
    );
  });

  it('delivers messages from the agent to its window', async () => {
    await PluginWindowsWrapper.mount();
    await dispatch('Windows.register', RAW_MESSAGE_BOARD_WINDOW);
    await dispatch('Windows.open', { windowId: 'message-board', request: {} });
    await PluginWindowsWrapper.openedWindow.loadPage();

    await PluginWindowsWrapper.sendFromAgent('message-board', 'Hello window');

    expect(PluginWindowsWrapper.openedWindow.messageBoardText).toBe(
      'Hello window',
    );
  });

  it('gives an error when the agent sends a message to a window that is not open', async () => {
    await dispatch('Windows.register', RAW_MESSAGE_BOARD_WINDOW);

    await expect(
      dispatch('Windows.send', {
        windowId: 'message-board',
        message: 'Hello window',
      }),
    ).rejects.toThrow(new Error('Window message-board is not open'));
  });

  it('closes the window when the agent closes it', async () => {
    PluginWindowsWrapper.nextWindowName('5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70');
    await dispatch('Windows.register', RAW_MESSAGE_BOARD_WINDOW);
    await dispatch('Windows.open', { windowId: 'message-board', request: {} });
    await PluginWindowsWrapper.openedWindow.loadPage();

    await dispatch('Windows.close', { windowId: 'message-board' });

    expect(invoke).toHaveBeenCalledWith('windows_close', {
      label: '5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70',
    });
  });
});
