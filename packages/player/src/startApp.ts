import { isTauri } from '@tauri-apps/api/core';
import type { Root } from 'react-dom/client';

export const startApp = async (root: Root) => {
  // Dynamic imports avoid loading Tauri modules in the browser
  if (isTauri()) {
    const { initPlayerApp } = await import('./initPlayerApp');
    await initPlayerApp(root);
  } else {
    const { initRemoteApp } = await import('./remoteControl');
    initRemoteApp(root);
  }
};
