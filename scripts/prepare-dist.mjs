import { cp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const files = [
  'index.html',
  'styles.css',
  'gradebook-core.js',
  'localization-core.js',
  'app.js',
  'manifest.webmanifest',
  'favicon.svg',
  'brand-symbol.svg',
  'version.json',
  'sw.js',
  'icon-192.png',
  'icon-512.png'
];

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of files) {
  if (!existsSync(file)) {
    if (file === 'icon-192.png' || file === 'icon-512.png') continue;
    throw new Error('Required application asset is missing: ' + file);
  }
  await cp(file, 'dist/' + file);
}
await mkdir('dist/locales', { recursive: true });
await cp('locales', 'dist/locales', { recursive: true });
console.log('Prepared offline application bundle in dist/.');
