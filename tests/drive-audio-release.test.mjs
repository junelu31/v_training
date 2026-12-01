import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { releaseDriveAudio } from '../drive-audio-release.js';

test('end practice stops every track and closes every context', async () => {
  const stopped = [];
  const closed = [];
  const unloaded = [];
  const cleared = [];
  const audio = {
    pause() { unloaded.push('pause'); },
    removeAttribute(name) { unloaded.push(name); },
    load() { unloaded.push('load'); }
  };
  await releaseDriveAudio({
    tracks: [{ stop() { stopped.push('mic'); } }, { stop() { stopped.push('extra'); } }],
    contexts: [{ close: async () => { closed.push('ctx'); }, onstatechange: () => {} }],
    nodes: [{ disconnect() { stopped.push('node'); }, onaudioprocess: () => {} }],
    sources: [{ stop() { stopped.push('loop'); }, disconnect() {} }],
    audios: [audio],
    videos: [audio],
    speechSynthesis: { cancel() { cleared.push('speech'); } },
    mediaSession: {
      set metadata(value) { cleared.push(value); },
      set playbackState(value) { cleared.push(value); },
      setActionHandler(action, handler) { cleared.push(`${action}:${handler}`); }
    },
    audioSession: { type: 'play-and-record' },
    wakeLock: { release: async () => { cleared.push('lock'); } }
  });
  assert.deepEqual(stopped, ['loop', 'node', 'mic', 'extra']);
  assert.deepEqual(closed, ['ctx']);
  assert.equal(unloaded.filter(item => item === 'pause').length, 2);
  assert.ok(cleared.includes('speech'));
  assert.ok(cleared.includes('none'));
  assert.ok(cleared.includes(null));
  assert.ok(cleared.includes('lock'));
  const ui = readFileSync(new URL('../drive-ui.js', import.meta.url), 'utf8');
  const finish = ui.slice(ui.indexOf('async function finishSession'), ui.indexOf('async function releaseLiveAudio'));
  const end = ui.slice(ui.indexOf('async function endPractice'), ui.indexOf('function spokenLine'));
  assert.match(finish, /releaseLiveAudio/);
  assert.ok(end.indexOf('await say(result.say)') < end.indexOf('finishSession'));
  assert.match(ui, /if \(audioReleased\)/);
});
