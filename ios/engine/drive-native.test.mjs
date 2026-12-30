import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

test('native Drive bundle starts a session with the same week phrases', async () => {
  const source = await readFile(resolve(root, 'ios/Lilt/Resources/drive-engine.js'), 'utf8');
  const context = { console, Date, Math, Float32Array, Uint8Array, ArrayBuffer, JSON };
  vm.createContext(context);
  vm.runInContext(source, context);
  const drive = context.LiltDrive;
  assert.ok(drive, 'LiltDrive global is missing');
  drive.configure({
    state: { goal: 'balanced', attempts: [], completed: [], driveLog: [] },
    voice: 'aurora',
    practiceMode: 'phrases',
    focus: false,
    breath: true
  });
  const config = drive.driveConfig();
  assert.ok(config.lines.length > 0, 'Drive phrases should come from the course bank');
  const started = drive.start();
  assert.equal(started.opening, started.prompt);
  assert.match(started.ui.progress, /phrase 1 of/);
  const plan = drive.speechPlan(started.opening, false);
  assert.ok(plan.length > 0);
  assert.ok(plan[0].path || plan[0].text);
  const ended = drive.endPractice();
  assert.equal(ended.say, 'Stopping. I saved this drive.');
  assert.equal(ended.entry.kind, 'coach');
  assert.equal(ended.entry.ended, true);
});
