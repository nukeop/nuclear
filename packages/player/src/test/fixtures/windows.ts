export const TEST_WINDOW_OPTIONS = {
  title: 'Test window',
  width: 360,
  height: 120,
  resizable: false,
  decorations: false,
  alwaysOnTop: true,
};

export const pluginSourceWithWindowLoadHook = (windowId: string) => `
  module.exports = {
    default: {
      async onEnable(api) {
        await api.Windows.open(${JSON.stringify(windowId)}, { options: {} });
      },
      onWindowLoad() {
        globalThis.testPluginWindowLoadHook();
      },
    },
  };
`;
