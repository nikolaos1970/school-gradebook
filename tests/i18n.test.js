'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
require('../i18n.js');

const i18n = global.SchoolGradebookI18n;

test('Greek is the default and only selectable locale until a translation is complete', () => {
  assert.equal(i18n.getLocale(), 'el');
  assert.deepEqual([...i18n.availableLocales], ['el']);
  assert.ok(i18n.catalogLocales.includes('en'));
  assert.deepEqual(i18n.setLocale('en'), {
    ok: false,
    locale: 'el',
    reason: 'not-fully-translated'
  });
  assert.equal(i18n.getLocale(), 'el');
});

test('translation lookup supports interpolation and safe Greek fallback', () => {
  assert.equal(i18n.t('common.save'), 'Αποθήκευση');
  assert.equal(i18n.t('unknown.key'), 'unknown.key');
  assert.equal(i18n.t('grades.count', { count: 3 }), '3 μαθητές');
  assert.deepEqual(i18n.setLocale('en'), { ok: false, locale: 'el', reason: 'not-fully-translated' });
  assert.equal(i18n.t('grades.count', { count: 3 }), '3 μαθητές');
});

test('date and number formatting use the active locale', () => {
  assert.match(i18n.formatDate('2026-12-25'), /25/);
  assert.match(i18n.formatNumber(1234.5), /1/);
  assert.equal(i18n.formatDate('not-a-date'), '—');
  assert.equal(i18n.formatNumber('not-a-number'), '—');
});

test('unsupported locale values safely resolve to Greek', () => {
  assert.equal(i18n.setLocale('xx').ok, false);
  assert.equal(i18n.t('common.cancel'), 'Ακύρωση');
  assert.equal(i18n.getLocaleTag(), 'el-GR');
});

test('all dynamic translation keys used by the app exist in Greek and English catalogs', () => {
  const fs = require('node:fs');
  const app = fs.readFileSync(require('node:path').join(__dirname, '..', 'app.js'), 'utf8');
  const keys = [...new Set([...app.matchAll(/\btr\('([^']+)'/g)].map(match => match[1]))];
  assert.ok(keys.length >= 30, 'expected the main application views to use translation keys');
  for (const key of keys) {
    assert.equal(i18n.hasKey(key, 'el'), true, 'missing Greek key: ' + key);
    assert.equal(i18n.hasKey(key, 'en'), true, 'missing English key: ' + key);
  }
});

test('all marked static HTML translation keys exist in Greek and English catalogs', () => {
  const fs = require('node:fs');
  const html = fs.readFileSync(require('node:path').join(__dirname, '..', 'index.html'), 'utf8');
  const keys = [...new Set([...html.matchAll(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g)].map(match => match[1]))];
  assert.ok(keys.length >= 25, 'expected lock screen, navigation and dashboard copy to be marked');
  for (const key of keys) {
    assert.equal(i18n.hasKey(key, 'el'), true, 'missing Greek key: ' + key);
    assert.equal(i18n.hasKey(key, 'en'), true, 'missing English key: ' + key);
  }
});
