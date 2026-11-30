let currentLabel = 'main';

export const getCurrentWindow = () => ({
  label: currentLabel,
  setDecorations: vi.fn(),
  setMinimizable: vi.fn(),
  minimize: vi.fn(),
  toggleMaximize: vi.fn(),
  close: vi.fn(),
  startDragging: vi.fn(),
  isMaximized: vi.fn().mockResolvedValue(false),
  show: vi.fn().mockResolvedValue(undefined),
  setFocus: vi.fn(),
});

export const windowMocks = {
  setCurrentLabel(label: string) {
    currentLabel = label;
  },

  reset() {
    currentLabel = 'main';
  },
};
