import type { WindowComponent } from '@nuclearplayer/plugin-sdk';

import { compileModule } from './compileModule';

export const hydrateWindowComponent = async (source: string) => {
  const moduleExports = await compileModule<WindowComponent>(source);
  return moduleExports.default;
};
