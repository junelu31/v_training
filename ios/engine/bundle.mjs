import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const outfile = resolve(root, 'ios/Lilt/Resources/drive-engine.js');
const course = await readFile(resolve(root, 'course.js'), 'utf8');

await mkdir(dirname(outfile), { recursive: true });
await build({
  absWorkingDir: root,
  entryPoints: ['ios/engine/drive-native.js'],
  bundle: true,
  format: 'iife',
  platform: 'neutral',
  target: 'es2020',
  outfile,
  banner: {
    js: `var window = globalThis;\n${course}\n`
  },
  logLevel: 'info'
});

const bundled = await readFile(outfile, 'utf8');
if (!bundled.includes('LiltDrive')) {
  throw new Error('Drive engine bundle is missing LiltDrive.');
}
await writeFile(outfile, bundled);
console.log(`Wrote ${outfile} (${bundled.length} bytes)`);
