type WindowStep =
  | { step: 'prepare'; label: string; options: unknown }
  | { step: 'open'; url: string; name: string };

class OpenedWindow extends EventTarget {
  document = document.implementation.createHTMLDocument();

  load() {
    this.dispatchEvent(new Event('load'));
  }
}

let steps: WindowStep[] = [];
let openedWindows: OpenedWindow[] = [];

export const windowOpenMock = {
  reset() {
    steps = [];
    openedWindows = [];
    vi.spyOn(window, 'open').mockImplementation((url = '', name = '') => {
      steps.push({ step: 'open', url: String(url), name });
      const opened = new OpenedWindow();
      openedWindows.push(opened);
      return opened as unknown as Window;
    });
  },

  async invoke(command: string, args?: unknown) {
    if (command === 'windows_prepare') {
      const { label, options } = args as { label: string; options: unknown };
      steps.push({ step: 'prepare', label, options });
    }
    return null;
  },

  get steps() {
    return steps;
  },

  get openedWindows() {
    return openedWindows;
  },
};
