import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createCoachSession } from '../drive-coach.js';
import { commandUsesCoachVoice, planCoachTurn } from '../drive-ui.js';
import { PRACTICE_VOICE } from '../drive-voice.js';

const turn = { tooNoisy: false, frames: [], sampleRate: 16000, samples: new Float32Array(0), hopVoicedMs: 0 };
const phrase = 'I need bread';
const nextLine = 'See you then.';

function burst() {
  const frames = [];
  for (let i = 0; i < 24; i++) {
    const need = i >= 8 && i < 16;
    frames.push({
      t: i * 0.02, rms: 0.08, voiced: true, hz: need ? 120 : 185,
      f2: need ? 1200 : 1900, f2Local: need ? 1200 : 1900, tilt: need ? -12 : -5,
      h1h2: need ? -12 : 2, brightness: -12, confidence: 0.9, fry: 0, unstable: false, vowel: true
    });
  }
  return frames;
}

test('repeat during a word drill speaks only that word and does not spend a phrase try', () => {
  const session = createCoachSession({ lines: [phrase, nextLine], now: 0 });
  const timings = [
    { text: 'I', startIndex: 0, endIndex: 8 },
    { text: 'need', startIndex: 8, endIndex: 16 },
    { text: 'bread', startIndex: 16, endIndex: 24 }
  ];
  const started = planCoachTurn({
    session,
    turn: { ...turn, frames: burst(), timings, hopVoicedMs: 800 },
    heard: phrase,
    at: 1000
  });
  assert.equal(started.type, 'word');
  assert.equal(started.model, 'need');
  const attempts = session.status().lineAttempts;
  const again = planCoachTurn({ session, turn, heard: 'say it again', at: 2000 });
  assert.equal(again.command, 'repeat');
  assert.equal(again.wordOnly, true);
  assert.equal(again.say, 'need');
  assert.notEqual(again.say, phrase);
  assert.equal(again.coachVoice, true);
  assert.equal(commandUsesCoachVoice(again.result), true);
  assert.equal(session.status().lineAttempts, attempts);
  assert.equal(session.prompt(), phrase);
  assert.equal(session.status().wordDrill, 'need');
});

test('next, repeat, and lines use the selected voice, and coaching replies stay on Aurora', () => {
  const lines = [phrase, nextLine];
  const session = createCoachSession({ lines, now: 0 });
  const repeat = planCoachTurn({ session, turn, heard: 'say it again', voice: PRACTICE_VOICE, at: 1000 });
  assert.equal(repeat.say, phrase);
  assert.equal(repeat.wordOnly, false);
  assert.equal(repeat.coachVoice, false);
  const next = planCoachTurn({ session, turn, heard: 'next phrase', voice: PRACTICE_VOICE, at: 2000 });
  assert.equal(next.say, nextLine);
  assert.equal(next.coachVoice, false);
  const back = planCoachTurn({ session, turn, heard: 'back to lines', voice: PRACTICE_VOICE, at: 3000 });
  assert.equal(back.command, 'lines');
  assert.equal(back.say, nextLine);
  assert.equal(back.coachVoice, false);
  const paused = planCoachTurn({ session, turn, heard: 'pause', voice: PRACTICE_VOICE, at: 4000 });
  assert.equal(paused.coachVoice, true);
  assert.match(paused.say, /paused/);
  const summary = planCoachTurn({
    session: createCoachSession({ lines, now: 0 }),
    turn,
    heard: 'how am I doing',
    voice: PRACTICE_VOICE,
    at: 1000
  });
  assert.equal(summary.coachVoice, true);
  const stopped = planCoachTurn({
    session: createCoachSession({ lines, now: 0 }),
    turn,
    heard: 'end practice',
    voice: PRACTICE_VOICE,
    at: 1000
  });
  assert.equal(stopped.coachVoice, true);
  assert.match(stopped.say, /saved this drive/);
  const resumed = planCoachTurn({ session, turn, heard: 'resume', voice: PRACTICE_VOICE, at: 5000 });
  assert.equal(resumed.coachVoice, true);
  const ui = readFileSync(new URL('../drive-ui.js', import.meta.url), 'utf8');
  const judge = ui.slice(ui.indexOf('async function judgeTurn'), ui.indexOf('function pushCaptured'));
  assert.match(judge, /speak\(plan\.confirm, \{ coach: true \}\)/);
  assert.match(judge, /if \(plan\.say\) await speak\(plan\.say\);/);
  assert.match(judge, /result\.wordOnly && result\.say/);
  assert.match(judge, /await speak\(result\.say, \{ coach: true \}\)/);
  assert.match(judge, /commandUsesCoachVoice\(result\)\) await say\(result\.say, \{ coach: true \}\)/);
  assert.match(judge, /else if \(result\.say\) await say\(result\.say\);/);
  assert.match(ui, /driveVoiceId === PRACTICE_VOICE \? PRACTICE_CLIPS : VOICE_CLIPS/);
});
