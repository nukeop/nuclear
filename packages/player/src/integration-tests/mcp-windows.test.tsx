import { dispatch } from '../services/bridge/bridgeDispatcher';
import {
  RAW_GREETING_WINDOW,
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
});
