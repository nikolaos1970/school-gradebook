'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const files = ['index.html', 'app.js', 'gradebook-core.js', 'i18n.js', 'styles.css', 'sw.js', 'manifest.webmanifest'];
test('production assets contain no assistant branding or tracking parameters', () => {
  for (const file of files) {
    const source = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(source, /chatgpt|openai|utm_source/i, file);
  }
});

test('application version metadata and service-worker cache stay in sync', () => {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const version = JSON.parse(fs.readFileSync('version.json', 'utf8'));
  const app = fs.readFileSync('app.js', 'utf8');
  const html = fs.readFileSync('index.html', 'utf8');
  const worker = fs.readFileSync('sw.js', 'utf8');
  assert.equal(version.version, pkg.version);
  assert.ok(app.includes("APP_VERSION='" + pkg.version + "'"));
  assert.ok(html.includes('styles.css?v=' + pkg.version));
  assert.ok(html.includes('app.js?v=' + pkg.version));
  assert.ok(worker.includes('school-gradebook-v' + pkg.version));
});
test('appearance controls and category-specific chart colors are present', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  const app = fs.readFileSync('app.js', 'utf8');
  assert.match(html, /id="appearancePreset"/);
  assert.match(html, /id="menuColor"/);
  assert.match(html, /id="chartOralColor"/);
  assert.match(html, /id="chartExamColor"/);
  assert.match(html, /id="chartTestColor"/);
  assert.match(html, /id="chartStudentAverageColor"/);
  assert.match(app, /function chartColorForField/);
  assert.match(app, /function initAppearanceControls/);
});

test('service worker waits for the user before activating an update', () => {
  const worker = fs.readFileSync('sw.js', 'utf8');
  const installHandler = worker.split("self.addEventListener('message'")[0];
  assert.ok(!installHandler.includes('skipWaiting'));
  assert.ok(worker.includes("event.data.type==='SKIP_WAITING')self.skipWaiting()"));
});

test('internationalization foundation is loaded and included in offline and desktop bundles', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  const worker = fs.readFileSync('sw.js', 'utf8');
  const build = fs.readFileSync('scripts/prepare-dist.mjs', 'utf8');
  const app = fs.readFileSync('app.js', 'utf8');
  assert.match(html, /i18n\\.js\\?v=/);
  assert.ok(html.indexOf('i18n.js') < html.indexOf('app.js'));
  assert.match(worker, /i18n\\.js/);
  assert.match(build, /'i18n\\.js'/);
  assert.match(app, /SchoolGradebookI18n\\.formatDate/);
});
