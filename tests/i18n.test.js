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
  assert.equal(i18n.t('grades.count', { count: 3 }), '3 βαθμοί');
  assert.deepEqual(i18n.setLocale('en'), { ok: false, locale: 'el', reason: 'not-fully-translated' });
  assert.equal(i18n.t('grades.count', { count: 3 }), '3 βαθμοί');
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
