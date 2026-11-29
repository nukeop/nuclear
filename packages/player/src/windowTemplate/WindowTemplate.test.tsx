import { WindowTemplateWrapper } from './WindowTemplate.test-wrapper';

vi.mock('@tauri-apps/api/core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@tauri-apps/api/core')>()),
  isTauri: vi.fn(),
}));

vi.mock('@tauri-apps/api/window', () => ({
  getCurrentWindow: vi.fn(),
}));

describe('Window template', () => {
  beforeEach(() => {
    WindowTemplateWrapper.reset();
  });

  it('shows the empty window template in a window that is not the main window', async () => {
    await WindowTemplateWrapper.startWindow(
      '5d8f0c1e-9b7a-4e2f-8c3d-1a6b4e9f2c70',
    );

    expect(WindowTemplateWrapper.template).toBeEmptyDOMElement();
  });
});
