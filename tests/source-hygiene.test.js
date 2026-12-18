'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const files = ['index.html', 'app.js', 'gradebook-core.js', 'styles.css', 'sw.js', 'manifest.webmanifest'];
test('production assets contain no assistant branding or tracking parameters', () => {
  for (const file of files) {
    const source = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(source, /chatgpt|openai|utm_source/i, file);
  }
});
