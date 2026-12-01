import isEqual from 'lodash-es/isEqual';
import { create } from 'zustand';

import type { WindowComponent } from '@nuclearplayer/plugin-sdk';

export type WindowOwner =
  { kind: 'app' } | { kind: 'plugin'; pluginId: string };

export type OpenWindow = {
  label: string;
  windowId: string;
  owner: WindowOwner;
  params: unknown;
  window: Window;
};

export type RegisteredComponent = {
  windowId: string;
  owner: WindowOwner;
  component: WindowComponent;
};

type WindowsState = {
  windows: OpenWindow[];
  components: RegisteredComponent[];
  addWindow: (window: OpenWindow) => void;
  removeWindow: (label: string) => void;
  registerComponent: (registered: RegisteredComponent) => void;
};

const isRegisteredFor =
  (windowId: string, owner: WindowOwner) => (registered: RegisteredComponent) =>
    registered.windowId === windowId && isEqual(registered.owner, owner);

export const findRegisteredComponent = (
  components: RegisteredComponent[],
  { windowId, owner }: Pick<OpenWindow, 'windowId' | 'owner'>,
) => components.find(isRegisteredFor(windowId, owner))?.component;

export const useWindowsStore = create<WindowsState>((set) => ({
  windows: [],
  components: [],

  addWindow: (window) =>
    set((state) => ({ windows: [...state.windows, window] })),

  removeWindow: (label) =>
    set((state) => ({
      windows: state.windows.filter((window) => window.label !== label),
    })),

  registerComponent: (registered) =>
    set((state) => ({
      components: [
        ...state.components.filter(
          (existing) =>
            !isRegisteredFor(registered.windowId, registered.owner)(existing),
        ),
        registered,
      ],
    })),
}));
