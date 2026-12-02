import { getEsbuild } from '../plugins/pluginCompiler';
import { evaluateModule } from '../plugins/PluginLoader';

export const compileModule = async <Exports>(source: string) => {
  const esbuild = await getEsbuild();
  const { code } = await esbuild.transform(source, {
    loader: 'tsx',
    format: 'cjs',
    jsx: 'automatic',
  });
  return evaluateModule(code) as Record<string, Exports>;
};
