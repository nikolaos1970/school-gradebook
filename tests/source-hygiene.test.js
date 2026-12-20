'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const files = ['index.html', 'app.js', 'gradebook-core.js', 'styles.css', 'sw.js', 'manifest.webmanifest', 'privacy.html'];

test('production assets contain no assistant branding or tracking parameters', () => {
  for (const file of files) {
    const source = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(source, /chatgpt|openai|utm_source/i, file);
  }
});

test('privacy notice distinguishes local gradebook data from hosting access logs', () => {
  const policy = fs.readFileSync('privacy.html', 'utf8');
  const app = fs.readFileSync('app.js', 'utf8');
  const html = fs.readFileSync('index.html', 'utf8');
  assert.match(policy, /IndexedDB/);
  assert.match(policy, /GitHub Pages/);
  assert.match(policy, /διεύθυνση IP/);
  assert.match(policy, /δεν αποστέλλει στον δημιουργό/);
  assert.match(html, /privacy\.html/);
  assert.doesNotMatch(app, /fetch\s*\(\s*['"]https?:\/\//i);
  assert.doesNotMatch(app, /new\s+(?:XMLHttpRequest|WebSocket)/i);
});
\ntest('beta onboarding requires explicit acknowledgement before PIN setup', () => {\n  const html = fs.readFileSync('index.html', 'utf8');\n  const app = fs.readFileSync('app.js', 'utf8');\n  assert.match(html, /id=\"betaNoticeDialog\"/);\n  assert.match(html, /μόνο πλασματικά δεδομένα/);\n  assert.match(html, /αντίγραφα ασφαλείας/);\n  assert.match(html, /δεν καταργεί δικαιώματα/);\n  assert.match(app, /betaNoticeDialog/);\n  assert.match(app, /localStorage\.setItem\(BETA_NOTICE_KEY,'accepted'\)/);\n});\n