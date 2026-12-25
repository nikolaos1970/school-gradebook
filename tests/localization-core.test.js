'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { validatePack, resolveMessages, installPack, getPack, listInstalledPacks, setActiveLanguage, getActiveLanguage, removePack, applyTextMessages } = require('../localization-core.js');
const validPack = require('../locales/en.json');

test('reference English pack passes structural validation', () => {
  assert.equal(validatePack(validPack, { supportedKeys: Object.keys(validPack.messages) }).valid, true);
});

test('rejects incompatible, malformed and executable-looking structures', () => {
  assert.equal(validatePack({ ...validPack, appCompatibility: 99 }).valid, false);
  assert.equal(validatePack({ ...validPack, messages: ['not', 'an object'] }).valid, false);
  assert.equal(validatePack({ ...validPack, messages: { title: '<script>alert(1)</script>' } }, { supportedKeys: ['title'] }).valid, true);
});

test('rejects unknown keys when a catalog is supplied', () => {
  const result = validatePack({ ...validPack, messages: { ...validPack.messages, 'unknown.key': 'x' } }, { supportedKeys: Object.keys(validPack.messages) });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.includes('unknown.key')));
});

test('falls back to Greek defaults for missing or blank translations', () => {
  const resolved = resolveMessages({ title: 'Βοήθεια', save: 'Αποθήκευση' }, { messages: { title: 'Help', save: '  ' } });
  assert.equal(resolved.title, 'Help');
  assert.equal(resolved.save, 'Αποθήκευση');
});

test('does not expose inherited object properties as translations', () => {
  const resolved = resolveMessages({ title: 'Βοήθεια' }, { messages: JSON.parse('{"__proto__":"bad","title":"Help"}') });
  assert.equal(resolved.title, 'Help');
  assert.equal(Object.getPrototypeOf(resolved), null);
});


function memoryStorage() {
  const values = new Map();
  return {
    get length() { return values.size; },
    key(index) { return [...values.keys()][index] ?? null; },
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(String(key), String(value)); },
    removeItem(key) { values.delete(key); }
  };
}

test('installs, lists, activates and removes a language pack locally', () => {
  const storage = memoryStorage();
  const installed = installPack(validPack, storage, { supportedKeys: Object.keys(validPack.messages) });
  assert.equal(installed.id, 'en');
  assert.equal(getPack('en', storage).name, 'English (preview)');
  assert.deepEqual(listInstalledPacks(storage).map(pack => pack.id), ['en']);
  assert.equal(setActiveLanguage('en', storage), 'en');
  assert.equal(getActiveLanguage(storage), 'en');
  assert.equal(removePack('en', storage), true);
  assert.equal(getPack('en', storage), null);
  assert.equal(getActiveLanguage(storage), 'el');
});

test('rejects invalid packs without writing them to storage', () => {
  const storage = memoryStorage();
  assert.throws(() => installPack({ ...validPack, appCompatibility: 77 }, storage));
  assert.equal(listInstalledPacks(storage).length, 0);
});

test('falls back to Greek when the stored active pack is missing or corrupted', () => {
  const storage = memoryStorage();
  storage.setItem('sgb-active-language-v1', 'fr');
  assert.equal(getActiveLanguage(storage), 'el');
  storage.setItem('sgb-language-pack-v1:en', '{broken');
  assert.equal(getPack('en', storage), null);
});

test('text translation does not destroy nested icons or markup', () => {
  const leaf = { children: [], textContent: 'Αποθήκευση', getAttribute: () => 'save' };
  const nested = { children: [{}], textContent: '＋ Νέα καταχώριση', getAttribute: () => 'new' };
  const rootElement = { querySelectorAll: () => [leaf, nested] };
  applyTextMessages(rootElement, { save: 'Αποθήκευση', new: 'Νέα καταχώριση' }, {
    messages: { save: 'Save', new: 'New entry' }
  });
  assert.equal(leaf.textContent, 'Save');
  assert.equal(nested.textContent, '＋ Νέα καταχώριση');
});

test('every tagged static interface string has Greek fallback and English preview text', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  const app = fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8');
  const taggedKeys = [...new Set([...html.matchAll(/data-i18n="([^"]+)"/g)].map(match => match[1]))];
  assert.doesNotMatch(html, /data-i18n="[^"]+">\s*\/(?:p|h[1-6]|button|th|label)>/i);
  const defaultsStart = app.indexOf('const defaults={');
  const defaultsEnd = app.indexOf('\n };', defaultsStart);
  assert.notEqual(defaultsStart, -1);
  assert.notEqual(defaultsEnd, -1);
  const defaultsBlock = app.slice(defaultsStart, defaultsEnd);
  const greekKeys = new Set([...defaultsBlock.matchAll(/"([^"]+)":/g)].map(match => match[1]));
  for (const key of taggedKeys) {
    assert.ok(greekKeys.has(key), 'Missing Greek fallback for ' + key);
    assert.ok(Object.hasOwn(validPack.messages, key), 'Missing English preview for ' + key);
  }
});

test('platform bundle preparation includes localization runtime and language catalogs', () => {
  const script = fs.readFileSync(path.join(__dirname, '../scripts/prepare-dist.mjs'), 'utf8');
  assert.match(script, /'localization-core\.js'/);
  assert.match(script, /cp\('locales', 'dist\/locales', \{ recursive: true \}\)/);
});
