import isEqual from 'lodash-es/isEqual';
import { create } from 'zustand';

import type {
  NuclearPluginAPI,
  WindowComponent,
} from '@nuclearplayer/plugin-sdk';

import type { WindowChannel } from '../services/windows/WindowChannel';

export type WindowOwner =
  | { kind: 'app' }
  | { kind: 'plugin'; pluginId: string };

type WindowKey = {
  windowId: string;
  owner: WindowOwner;
};

export type OpenWindow = WindowKey & {
  label: string;
  params: unknown;
  channel: WindowChannel;
  page?: Window;
};

export type RegisteredComponent = WindowKey & {
  component: WindowComponent;
  api: NuclearPluginAPI;
};

type WindowsState = {
  windows: OpenWindow[];
  components: RegisteredComponent[];
  addWindow: (window: OpenWindow) => void;
  setWindowPage: (label: string, page: Window) => void;
  removeWindow: (label: string) => void;
  registerComponent: (registered: RegisteredComponent) => void;
};

const isFor =
  ({ windowId, owner }: WindowKey) =>
  (entry: WindowKey) =>
    entry.windowId === windowId && isEqual(entry.owner, owner);

export const findRegisteredComponent = (
  components: RegisteredComponent[],
  key: WindowKey,
) => components.find(isFor(key));

export const findOpenWindow = (windows: OpenWindow[], key: WindowKey) =>
  windows.find(isFor(key));

export const useWindowsStore = create<WindowsState>((set) => ({
  windows: [],
  components: [],

  addWindow: (window) =>
    set((state) => ({ windows: [...state.windows, window] })),

  setWindowPage: (label, page) =>
    set((state) => ({
      windows: state.windows.map((window) => {
        if (window.label !== label) {
          return window;
        }
        return { ...window, page };
      }),
    })),

  removeWindow: (label) =>
    set((state) => ({
      windows: state.windows.filter((window) => window.label !== label),
    })),

  registerComponent: (registered) =>
    set((state) => ({
      components: [
        ...state.components.filter((existing) => !isFor(registered)(existing)),
        registered,
      ],
    })),
}));
