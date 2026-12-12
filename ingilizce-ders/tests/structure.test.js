const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

test('index.html has required offline structure and mount points', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.match(html, /<html lang="tr">/);
  for (const id of [
    'unit-tabs',
    'section-nav',
    'progress-bar-fill',
    'progress-label',
    'main-stage',
    'answer-key-toggle',
    'print-btn',
    'reset-unit-btn'
  ]) {
    assert.ok(html.includes(`id="${id}"`), `Missing mount point #${id}`);
  }
  // Offline file:// safety: no ES module scripts or external http(s) URLs
  assert.ok(!html.includes('type="module"'), 'Must not use type="module" for file:// compatibility');
  assert.ok(!/https?:\/\//i.test(html), 'Must not depend on external URLs');
});

test('CSS tokens enforce calm palette and prominent 48px buttons', () => {
  const tokens = fs.readFileSync(path.join(ROOT, 'css', 'tokens.css'), 'utf8');
  assert.ok(tokens.includes('--bg-paper: #F8F7F4'));
  assert.ok(tokens.includes('--accent-primary: #2B4C7E'));
  assert.ok(tokens.includes('--ok-text: #2E7D5B'));
  assert.ok(tokens.includes('--err-text: #B84A39'));
  assert.ok(tokens.includes('--btn-min-h: 48px'));

  const components = fs.readFileSync(path.join(ROOT, 'css', 'components.css'), 'utf8');
  assert.ok(components.includes('min-height: var(--btn-min-h)'));
  assert.ok(tokens.includes(':focus-visible'));
});
