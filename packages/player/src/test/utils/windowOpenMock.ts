class OpenedWindow extends EventTarget {
  document = document.implementation.createHTMLDocument();

  load() {
    this.dispatchEvent(new Event('load'));
  }

  close() {
    this.dispatchEvent(new Event('pagehide'));
  }
}

let openedWindows: OpenedWindow[] = [];

export const windowOpenMock = {
  reset() {
    openedWindows = [];
    vi.spyOn(window, 'open').mockImplementation(() => {
      const opened = new OpenedWindow();
      openedWindows.push(opened);
      return opened as unknown as Window;
    });
  },

  get openedWindows() {
    return openedWindows;
  },
};
