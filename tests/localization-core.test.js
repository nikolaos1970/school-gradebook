'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { validatePack, resolveMessages } = require('../localization-core.js');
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
