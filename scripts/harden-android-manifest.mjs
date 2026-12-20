import { readFile, writeFile } from 'node:fs/promises';

const file = 'android/app/src/main/AndroidManifest.xml';
let xml = await readFile(file, 'utf8');
if (!/<application\b/.test(xml)) throw new Error('Android application element not found');
if (/\bandroid:allowBackup\s*=/.test(xml)) {
  xml = xml.replace(/android:allowBackup\s*=\s*["'][^"']*["']/, 'android:allowBackup="false"');
} else {
  xml = xml.replace(/<application\b/, '<application android:allowBackup="false"');
}
if (/\bandroid:usesCleartextTraffic\s*=/.test(xml)) {
  xml = xml.replace(/android:usesCleartextTraffic\s*=\s*["'][^"']*["']/, 'android:usesCleartextTraffic="false"');
} else {
  xml = xml.replace(/<application\b/, '<application android:usesCleartextTraffic="false"');
}
await writeFile(file, xml);
console.log('Android cloud backup disabled; cleartext traffic disabled.');
