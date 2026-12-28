import { build } from 'esbuild';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
export async function source(file) {
  return readFile(new URL('../src/app/' + file, import.meta.url), 'utf8');
}
export async function pureModule(file) {
  const code = ts.transpileModule(await source(file), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
}
/** Loads a module together with everything it imports; for code without Angular components. */
export async function bundledModule(file) {
  const { outputFiles } = await build({
    entryPoints: [fileURLToPath(new URL('../src/app/' + file, import.meta.url))],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    target: 'es2022',
    logLevel: 'error',
  });
  return import(
    'data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64')
  );
}
export { ts };
