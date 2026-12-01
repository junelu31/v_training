import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseDriveStart, readPracticeMode, stripDriveStart, writePracticeMode } from '../drive-launch.js';

test('drive=start is recognized from the query or the hash and then removed', () => {
  assert.equal(parseDriveStart({ search: '?drive=start', hash: '' }), true);
  assert.equal(parseDriveStart({ search: '?coachTest=1&drive=start', hash: '' }), true);
  assert.equal(parseDriveStart({ search: '', hash: '#drive=start' }), true);
  assert.equal(parseDriveStart({ search: '', hash: '#drive=start&x=1' }), true);
  assert.equal(parseDriveStart({ search: '?drive=later', hash: '' }), false);
  assert.equal(parseDriveStart({ search: '', hash: '#practice' }), false);
  assert.equal(stripDriveStart('https://lilt.junelu31.workers.dev/?drive=start'), '/');
  assert.equal(stripDriveStart('https://lilt.junelu31.workers.dev/?coachTest=1&drive=start'), '/?coachTest=1');
  assert.equal(stripDriveStart('https://lilt.junelu31.workers.dev/#drive=start'), '/');
  assert.equal(stripDriveStart('https://lilt.junelu31.workers.dev/practice?drive=start#week'), '/practice#week');
});

test('the last Drive mode is phrases or conversation, never Japanese', () => {
  const store = new Map();
  const storage = {
    getItem: key => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value)
  };
  assert.equal(readPracticeMode(storage), 'phrases');
  assert.equal(writePracticeMode(storage, 'conversation'), 'conversation');
  assert.equal(readPracticeMode(storage), 'conversation');
  store.set('lilt-drive-mode', 'japanese');
  assert.equal(readPracticeMode(storage), 'phrases');
  assert.equal(writePracticeMode(storage, 'japanese'), 'phrases');
  const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
  assert.match(app, /parseDriveStart/);
  assert.match(app, /requestDriveAutostart/);
  assert.match(app, /stripDriveStart/);
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /id="coachTapStart"/);
  assert.equal(html.includes('data-drive-mode="japanese"'), false);
});
