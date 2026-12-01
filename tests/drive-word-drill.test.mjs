import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  createCoachSession,
  drillWords,
  gradeWordTake,
  localizedDrillWords,
  clipSliceForWord,
  misreadWord,
  MAX_WORD_TRIES,
  shouldLeavePhrase
} from '../drive-coach.js';
import { applyCoachLine, planCoachTurn } from '../drive-ui.js';
import { COACH_VOICE } from '../drive-voice.js';
import { SESSION_LINES } from '../drive-session.js';
import { CONVERSATION_PROMPTS } from '../drive-conversation.js';

const goal = { pitch: [160, 210], brightness: [-16, -10] };
const phrase = 'I need bread';

function burst(partial, count) {
  const frames = [];
  for (let i = 0; i < count; i++) {
    frames.push({
      t: i * 0.02,
      rms: 0.08,
      voiced: true,
      hz: partial.hz,
      f1: partial.f1 ?? 450,
      f2: partial.f2 ?? 1900,
      f2Local: partial.f2 ?? 1900,
      f3: 2800,
      vtl: 14.8,
      tilt: partial.tilt ?? -5,
      resonance: -8,
      brightness: -12,
      centroid: 1500,
      h1h2: partial.h1h2 ?? 2,
      fry: partial.fry ?? 0,
      confidence: 0.9,
      unstable: false,
      support: 20,
      vowel: true
    });
  }
  return frames;
}

function take(frames, { timings } = {}) {
  return { frames, timings, snrDb: 18, voicedFraction: 0.6, tooNoisy: false, sampleRate: 16000, samples: new Float32Array(1600), hopVoicedMs: 800 };
}

const timings = [
  { text: 'I', startIndex: 0, endIndex: 8 },
  { text: 'need', startIndex: 8, endIndex: 16 },
  { text: 'bread', startIndex: 16, endIndex: 24 }
];

function missedPhrase() {
  return [
    ...burst({ hz: 185 }, 8),
    ...burst({ hz: 120, f2: 1200, h1h2: -12, tilt: -12 }, 8),
    ...burst({ hz: 185 }, 8)
  ];
}

test('a localized miss starts word practice and does not spend another phrase try', () => {
  const session = createCoachSession({ lines: [phrase, 'See you then.'], now: 0 });
  const plan = planCoachTurn({
    session,
    turn: take(missedPhrase(), { timings }),
    heard: phrase,
    goal,
    at: 1000
  });
  assert.equal(plan.type, 'word');
  assert.equal(plan.resumePhrase, false);
  assert.equal(plan.model, 'need');
  assert.ok(plan.feedbackText, 'a word drill cleared the coaching line');
  assert.notEqual(plan.model, phrase);
  assert.equal(plan.follow, 'need');
  assert.match(plan.showSub, /Word practice: need/);
  assert.equal(session.status().lineAttempts, 1);
  assert.equal(session.status().wordDrill, 'need');
  assert.equal(session.prompt(), phrase);
});

test('a passed word returns to the full phrase and word tries stay off the phrase cap', () => {
  const session = createCoachSession({ lines: [phrase, 'See you then.'], now: 0 });
  planCoachTurn({ session, turn: take(missedPhrase(), { timings }), heard: phrase, goal, at: 1000 });
  const clean = take(burst({ hz: 180, f2: 1900, h1h2: 1, tilt: -5 }, 10));
  const again = planCoachTurn({ session, turn: clean, heard: 'need', goal, at: 2000 });
  assert.equal(again.type, 'word');
  assert.equal(again.resumePhrase, true);
  assert.equal(again.model, phrase);
  assert.notEqual(again.model, 'See you then.');
  assert.equal(again.follow, phrase);
  assert.equal(session.status().lineAttempts, 1);
  assert.equal(session.status().wordDrill, '');
  assert.equal(session.prompt(), phrase);
});

test('five word tries return to the phrase without counting toward the phrase cap', () => {
  const session = createCoachSession({ lines: [phrase], now: 0 });
  planCoachTurn({ session, turn: take(missedPhrase(), { timings }), heard: phrase, goal, at: 1000 });
  const bad = take(burst({ hz: 110, f2: 1100, h1h2: -14, tilt: -12 }, 10));
  let last;
  for (let n = 0; n < MAX_WORD_TRIES; n += 1) {
    last = planCoachTurn({ session, turn: bad, heard: 'need', goal, at: 2000 + n });
    assert.equal(session.status().lineAttempts, 1, `try ${n + 1}`);
  }
  assert.equal(last.follow, phrase);
  assert.equal(session.wordDrillStatus(), null);
  const wrap = session.wrapUp();
  const row = wrap.problems.find(item => item.word === 'need');
  assert.equal(row.fixed, false);
});

test('a whole-phrase miss stays on the phrase', () => {
  const flat = burst({ hz: 180, f2: 1900, h1h2: 2, tilt: -5 }, 40);
  const session = createCoachSession({ lines: ['one two three four'], now: 0 });
  const plan = planCoachTurn({
    session,
    turn: take(flat),
    heard: 'one two three four',
    goal,
    at: 1000
  });
  assert.notEqual(plan.type, 'word');
  assert.equal(session.wordDrillStatus(), null);
  assert.equal(plan.follow, 'one two three four');
});

test('conversation does not start a word drill', () => {
  const session = createCoachSession({ practice: 'conversation', now: 0 });
  const plan = planCoachTurn({
    session,
    turn: take(missedPhrase(), { timings }),
    heard: phrase,
    goal,
    at: 1000
  });
  assert.notEqual(plan.type, 'word');
  assert.equal(session.beginWordDrill(['need']), null);
  assert.equal(session.wordDrillStatus(), null);
});

test('end practice and a voice switch work during word practice and do not spend a try', () => {
  const session = createCoachSession({ lines: [phrase], now: 0 });
  planCoachTurn({ session, turn: take(missedPhrase(), { timings }), heard: phrase, goal, at: 1000 });
  const voice = planCoachTurn({ session, turn: take(burst({ hz: 180 }, 8)), heard: 'switch voice', goal, at: 1500, voice: COACH_VOICE });
  assert.equal(voice.type, 'voice');
  assert.equal(voice.say, 'need');
  assert.equal(session.status().lineAttempts, 1);
  assert.equal(session.status().wordDrill, 'need');
  const ended = planCoachTurn({ session, turn: take(burst({ hz: 180 }, 8)), heard: 'end practice', goal, at: 1600 });
  assert.equal(ended.type, 'command');
  assert.equal(ended.command, 'stop');
  assert.equal(session.status().stopped, true);
  assert.equal(session.status().lineAttempts, 1);
});

test('a fixed word is marked fixed on the wrap', () => {
  const session = createCoachSession({ lines: [phrase], now: 0 });
  planCoachTurn({ session, turn: take(missedPhrase(), { timings }), heard: phrase, goal, at: 1000 });
  planCoachTurn({ session, turn: take(burst({ hz: 180, f2: 1900, h1h2: 1, tilt: -5 }, 10)), heard: 'need', goal, at: 2000 });
  const wrap = session.wrapUp();
  const row = wrap.problems.find(item => item.word === 'need');
  assert.ok(row);
  assert.equal(row.fixed, true);
});

test('drill helpers rank words, grade a single word, and slice when timings exist', () => {
  assert.deepEqual(localizedDrillWords([
    { text: 'I', flags: [] },
    { text: 'need', flags: [{ issue: 'low', speak: true, confidence: 0.8 }] },
    { text: 'bread', flags: [{ issue: 'flat', speak: true, confidence: 0.9 }] }
  ]), ['need']);
  assert.equal(gradeWordTake({ words: [{ text: 'need', flags: [] }], transcript: 'need', expected: 'need' }).passed, true);
  assert.equal(gradeWordTake({ words: [{ text: 'need', flags: [{ issue: 'heavy', speak: true }] }], transcript: 'need', expected: 'need' }).passed, false);
  assert.equal(gradeWordTake({ words: [], transcript: 'bread', expected: 'need' }).passed, false);
  assert.deepEqual(clipSliceForWord([{ text: 'need', start: 0.4, end: 0.7 }], 'need'), { start: 0.4, end: 0.7 });
  assert.equal(clipSliceForWord([], 'need'), null);
  const ui = readFileSync(new URL('../drive-ui.js', import.meta.url), 'utf8');
  assert.match(ui, /Word practice:/);
  const progress = ui.slice(ui.indexOf('function paintProgress'), ui.indexOf('function voicedExpectation'));
  assert.equal(progress.includes('Word practice'), false);
  const judge = ui.slice(ui.indexOf('async function judgeTurn'), ui.indexOf('function pushCaptured'));
  const wordAt = judge.indexOf("plan.type === 'word'");
  const followAt = judge.indexOf('await say(plan.follow)');
  assert.ok(wordAt > -1 && followAt > wordAt);
  const wordBranch = judge.slice(wordAt, followAt);
  assert.match(wordBranch, /return;/);
  assert.match(wordBranch, /plan\.model/);
  assert.equal(wordBranch.includes('session.prompt()'), false);
});

test('a dashed compound drills the real word, and a filler is never a target', () => {
  assert.deepEqual(drillWords('Mmm—maybe we meet near noon.'), ['maybe', 'we', 'meet', 'near', 'noon']);
  assert.deepEqual(drillWords("I'll meet you."), ["I'll", 'meet', 'you']);
  assert.deepEqual(localizedDrillWords([
    { text: 'Mmm—maybe', flags: [{ issue: 'low', speak: true, confidence: 0.9 }] },
    { text: 'meet', flags: [{ issue: 'dark', speak: true, confidence: 0.4 }] }
  ]), ['maybe', 'meet']);
  assert.deepEqual(localizedDrillWords([
    { text: 'Mmm', flags: [{ issue: 'low', speak: true, confidence: 0.9 }] }
  ]), []);
  for (const heard of ['maybe', 'Mmm maybe', 'Mmm—maybe', 'maybe we meet']) {
    assert.equal(gradeWordTake({ words: [], transcript: heard, expected: 'maybe' }).passed, true, heard);
    assert.equal(gradeWordTake({ words: [], transcript: heard, expected: 'Mmm—maybe' }).passed, true, heard);
  }
  assert.equal(gradeWordTake({ words: [], transcript: 'Mmm', expected: 'maybe' }).passed, false);
  assert.equal(gradeWordTake({ words: [], transcript: 'mmm', expected: 'Mmm' }).passed, false);
});

test('every drillable word in the phrase bank and conversation prompts passes on its own spelling', async () => {
  globalThis.window = globalThis.window || {};
  await import('../course.js');
  const content = globalThis.window.COURSE_CONTENT;
  const week = content.drives.find(drive => drive.id === 'week-1');
  const weekLines = week.lines.map(id => content.drills.find(drill => drill.id === id)?.phrase).filter(Boolean);
  assert.equal(weekLines.length, 53);
  const drills = content.drills.filter(drill => drill.phrase);
  const lines = [...weekLines, ...drills.map(drill => drill.phrase), ...CONVERSATION_PROMPTS];
  const seen = new Set();
  for (const line of lines) {
    for (const word of drillWords(line)) {
      const key = word.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      const grade = gradeWordTake({ words: [], transcript: word, expected: word });
      assert.equal(grade.passed, true, `${word} in “${line}”`);
    }
  }
  assert.ok(seen.size > 40);
});

test('a normal reading of a dashed sentence is not a misread and can be achieved', async () => {
  globalThis.window = globalThis.window || {};
  await import('../course.js');
  const drills = globalThis.window.COURSE_CONTENT.drills;
  const phrase = id => drills.find(drill => drill.id === id).phrase;
  const opening = phrase('reset');
  assert.equal(misreadWord(opening, 'Mmm maybe we meet near noon'), '');
  assert.equal(misreadWord(opening, 'maybe we meet near noon'), '');
  assert.equal(misreadWord(opening, 'Mmm um maybe we meet near noon'), '');
  assert.equal(misreadWord(opening, 'Mmm maybe we meet near moon'), 'noon');
  for (const id of ['pitch', 'emotion', 'transition']) {
    const line = phrase(id);
    const heard = line.replace(/[\u2010\u2011\u2012\u2013\u2014\u2015-]/g, ' ');
    assert.equal(misreadWord(line, heard), '', line);
  }
  const session = createCoachSession({ lines: [opening, 'See you then.'], now: 0 });
  const plan = planCoachTurn({
    session,
    turn: take(burst({ hz: 180, f2: 1900, h1h2: 1, tilt: -5 }, 12)),
    heard: 'Mmm maybe we meet near noon',
    goal,
    at: 1000
  });
  assert.notEqual(plan.type, 'word');
  assert.equal(session.status().wordDrill, '');
  assert.equal(session.prompt(), 'See you then.');
  const wrap = session.wrapUp();
  assert.equal(wrap.achieved, 1);
  assert.equal(wrap.attempted, 1);
});

test('a coaching note is not a pass, replays the sentence, and the wrap agrees', () => {
  const breath = SESSION_LINES.breathiness;
  assert.equal(applyCoachLine({ spoken: false, text: '', issue: 'held' }, breath).issue, 'cue');
  assert.equal(applyCoachLine({ spoken: true, text: 'Need is closer.', issue: 'held' }, 'Need is closer.').issue, 'held');
  const session = createCoachSession({ lines: ['Meet me here.', 'Next one.'], now: 0 });
  const clean = take(burst({ hz: 180, f2: 1900, h1h2: 1, tilt: -5 }, 12));
  let last;
  for (let n = 0; n < 3; n += 1) {
    last = planCoachTurn({
      session,
      turn: { ...clean, lineCue: breath },
      heard: 'Meet me here.',
      goal,
      at: 1000 + n
    });
    if (n < 2) {
      assert.equal(session.status().lineAttempts, n + 1);
      assert.equal(last.feedbackText, breath);
      assert.equal(last.praise, '');
      assert.equal(last.follow, 'Meet me here.');
      assert.equal(session.prompt(), 'Meet me here.');
      assert.equal(shouldLeavePhrase({ passed: false, attempts: n + 1, mode: 'lines' }), false);
    }
  }
  assert.equal(session.prompt(), 'Next one.');
  assert.notEqual(last.follow, 'Meet me here.');
  const wrap = session.wrapUp();
  assert.equal(wrap.achieved, 0);
  assert.equal(wrap.attempted, 1);
  assert.equal(wrap.problems.length, 0);
});

test('a missed phrase comes back once later, and end practice does not wait for it', () => {
  const bank = ['Alpha one.', 'Beta two.', 'Gamma three.', 'Delta four.', 'Epsilon five.', 'Zeta six.'];
  const session = createCoachSession({ lines: bank, now: 0 });
  const miss = {
    tooNoisy: false,
    feedback: { spoken: true, text: 'sat low', issue: 'low', cursor: 1 },
    words: [{ text: 'alpha', flags: [{ issue: 'low', speak: true }] }],
    profile: { label: 'androgynous' }
  };
  const pass = {
    tooNoisy: false,
    feedback: { spoken: false, text: '', issue: 'held', cursor: 1 },
    words: [],
    profile: { label: 'feminine' }
  };
  for (let n = 0; n < 3; n += 1) session.noteAnalysis(miss, { transcript: bank[0], at: n });
  assert.equal(session.advance(), bank[1]);
  const early = createCoachSession({ lines: bank, now: 0 });
  for (let n = 0; n < 3; n += 1) early.noteAnalysis(miss, { transcript: bank[0], at: n });
  early.advance();
  const stopped = early.command('stop', 50);
  assert.equal(stopped.type, 'stop');
  assert.equal(early.prompt(), bank[1]);
  assert.equal(stopped.entry.coach.wrap.attempted, 1);
  assert.equal(stopped.entry.coach.wrap.achieved, 0);
  for (let index = 1; index <= 4; index += 1) {
    session.noteAnalysis(pass, { transcript: bank[index], at: 10 + index });
    const next = session.advance();
    if (index < 4) assert.equal(next, bank[index + 1]);
    else assert.equal(next, bank[0]);
  }
  assert.equal(session.status().lineAttempts, 0);
  session.noteAnalysis(pass, { transcript: bank[0], at: 40 });
  assert.equal(session.wrapUp().achieved, 5);
  assert.equal(session.wrapUp().attempted, 5);
  assert.equal(session.advance(), bank[5]);
});
