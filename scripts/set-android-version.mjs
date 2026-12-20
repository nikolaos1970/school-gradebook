import { readFile, writeFile } from 'node:fs/promises';

const info = JSON.parse(await readFile('version.json', 'utf8'));
const match = String(info.version).match(/^(\d+)\.(\d+)\.(\d+)/);
if (!match) throw new Error('Invalid application version in version.json');
const [, major, minor, patch] = match;
const versionCode = Number(major) * 10000 + Number(minor) * 100 + Number(patch);
const file = 'android/app/build.gradle';
let gradle = await readFile(file, 'utf8');
if (!/versionCode\s+\d+/.test(gradle) || !/versionName\s+["'][^"']+["']/.test(gradle)) {
  throw new Error('Could not locate Android versionCode/versionName in generated Gradle file');
}
gradle = gradle.replace(/versionCode\s+\d+/, 'versionCode ' + versionCode);
gradle = gradle.replace(/versionName\s+["'][^"']+["']/, 'versionName "' + info.version + '"');
await writeFile(file, gradle);
console.log('Android version set to ' + info.version + ' (' + versionCode + ').');
