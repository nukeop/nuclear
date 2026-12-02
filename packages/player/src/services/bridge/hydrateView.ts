import type {
  CustomViewComponent,
  CustomViewDefinition,
} from '@nuclearplayer/plugin-sdk';

import { compileModule } from './compileModule';

export type RawViewRoute = {
  path: string;
  export?: string;
};

export type RawViewDefinition = {
  id: string;
  title: string;
  icon: string;
  source: string;
  routes: RawViewRoute[];
};

export const hydrateView = async (
  rawView: RawViewDefinition,
): Promise<CustomViewDefinition> => {
  const moduleExports = await compileModule<CustomViewComponent>(
    rawView.source,
  );

  return {
    id: rawView.id,
    title: rawView.title,
    icon: rawView.icon,
    routes: rawView.routes.map((route) => ({
      path: route.path,
      component: moduleExports[route.export ?? 'default'],
    })),
  };
};
