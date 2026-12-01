import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync, existsSync } from 'node:fs';
import { CUE_LIBRARY, FEEDBACK_LINES, IMPROVED_LINES, ISSUE_ORDER, fillWord, problemPhrase } from '../drive-cues.js';
import { SESSION_LINES } from '../drive-session.js';
import { createCoachSession, followUpLine, openingLine } from '../drive-coach.js';
import { COACH_LINES, COACH_VOICE, COACH_VOICE_SPEED, PRACTICE_LEAD_LINES, PRACTICE_VOICE, clipFile, fixedVoiceLines, fragmentKey, fragmentLines, fragmentWords, planSpeech, soloFragmentKey, voiceKey } from '../drive-voice.js';
import { PRACTICE_CUE_LIBRARY } from '../drive-cues.js';
import { PRACTICE_SESSION_LINES } from '../drive-session.js';
import { PRACTICE_CLIPS, VOICE_CLIPS } from '../drive-voice-clips.js';

const has = text => Boolean(VOICE_CLIPS[text.startsWith("~") ? text : voiceKey(text)]);
const hasPractice = text => Boolean(PRACTICE_CLIPS[text.startsWith("~") ? text : voiceKey(text)]);
globalThis.window = {};
await import('../course.js');
const content = globalThis.window.COURSE_CONTENT;
const ids = new Set(content.drives.flatMap(drive => drive.lines));
const phrases = content.drills.filter(drill => ids.has(drill.id)).map(drill => drill.phrase);

test('every fixed line has a clip file that exists and stays small', () => {
  const coachSource = readFileSync(new URL('../drive-coach.js', import.meta.url), 'utf8');
  const literals = [...coachSource.matchAll(/(?:say: |type: '[a-z-]+', text: )'([^'$]+)'/g)].map(match => match[1]);
  assert.ok(literals.length >= 5, `found ${literals.length} spoken literals`);
  for (const line of literals) assert.ok(COACH_LINES.includes(line), line);
  const fixed = [...COACH_LINES, ...Object.values(SESSION_LINES), ...Object.values(CUE_LIBRARY).flatMap(entry => entry.variants), ...literals, ...phrases];
  for (const line of fixed) {
    assert.ok(has(line), `no clip for: ${line}`);
    const file = new URL(`../public/${clipFile(line)}`, import.meta.url);
    assert.ok(existsSync(file), `missing file for: ${line}`);
    assert.ok(statSync(file).size < 80000, `clip too large: ${line}`);
  }
});

test('opening and follow-up lines play entirely from clips', () => {
  for (const phrase of phrases) {
    for (const line of [openingLine(phrase), openingLine(phrase, { resumed: true }), openingLine(phrase, { switched: true }), followUpLine({ prompt: phrase, next: phrase }), followUpLine({ prompt: phrase, coached: true })]) {
      assert.equal(line, phrase);
      const plan = planSpeech(line, has);
      assert.deepEqual(plan, [{ clip: phrase }], `phrase prompt left the clip: ${line}`);
    }
  }
  for (const idle of [openingLine(''), openingLine('', { resumed: true }), openingLine('', { switched: true })]) {
    const plan = planSpeech(idle, has);
    assert.ok(plan.length === 1 && plan[0].clip, idle);
    assert.equal(/match|talk in this/i.test(idle), false, idle);
  }
});

test('each drive loads a long conversational phrase bank', () => {
  assert.ok(phrases.length >= 60, `only ${phrases.length} drive phrases`);
  for (const drive of content.drives) {
    assert.ok(drive.lines.length >= 50, `${drive.id} has ${drive.lines.length} lines`);
    const linePhrases = drive.lines.map(id => content.drills.find(drill => drill.id === id)?.phrase).filter(Boolean);
    assert.equal(linePhrases.length, drive.lines.length, drive.id);
    assert.equal(new Set(linePhrases).size, linePhrases.length, drive.id);
  }
});

test('a line that names a word is stitched from fragments of the coach voice, not a second voice', () => {
  const cue = CUE_LIBRARY.fry.variants[0];
  assert.deepEqual(planSpeech(`Arriving fell into fry. ${cue}`, has), [{ clip: '~arriving' }, { clip: '~fell into fry' }, { clip: cue }]);
  const grouped = planSpeech(`Arriving and ready fell into fry. ${cue}`, has);
  assert.ok(grouped.every(part => part.clip), JSON.stringify(grouped));
  assert.equal(grouped.some(part => part.clip === '~and'), true);
  const words = [...new Set(phrases.flatMap(fragmentWords))];
  const problems = ISSUE_ORDER.flatMap(a => [problemPhrase([a]), ...ISSUE_ORDER.filter(b => b !== a).map(b => problemPhrase([a, b]))]);
  for (const word of words) {
    for (const problem of problems) {
      const plan = planSpeech(`${word} ${problem}. ${cue}`, has);
      assert.ok(plan.every(part => part.clip), `runtime part in: ${word} ${problem}`);
    }
    for (const template of IMPROVED_LINES) {
      const plan = planSpeech(fillWord(template, word), has);
      assert.ok(plan.every(part => part.clip), `runtime part in: ${fillWord(template, word)}`);
    }
  }
  // Words with curly apostrophes in the course text still match.
  assert.ok(planSpeech('I\u2019m dropped.', has).every(part => part.clip));
});

test('the summary is stitched up to 199 phrases and falls back above that', () => {
  const plan = planSpeech('12 phrases. 9 held, 3 had a note, 2 too noisy to coach.', has);
  assert.deepEqual(plan.map(part => part.clip), ['~12', '~phrases', '~9', '~held', '~3', '~had a note', '~2', '~too noisy to coach']);
  assert.ok(planSpeech('199 phrases. 150 held, 49 had a note.', has).every(part => part.clip));
  assert.deepEqual(planSpeech('240 phrases. 200 held, 40 had a note.', has), [{ text: '240 phrases. 200 held, 40 had a note.' }]);
  assert.deepEqual(planSpeech('Zebra dropped.', has), [{ text: 'Zebra dropped.' }], 'an unknown word sends the whole part to one fallback voice');
});

test('command replies play entirely from coach-voice clips', () => {
  const phrase = phrases[0];
  const lines = [phrase, phrases[1] || phrase];
  const replies = [];
  const fresh = () => createCoachSession({ lines, now: 0 });
  let session = fresh();
  replies.push(session.command('next').say);
  session = fresh();
  replies.push(session.command('repeat').say);
  session = fresh();
  replies.push(session.command('pause').say);
  replies.push(session.command('resume').say);
  session = fresh();
  replies.push(session.command('stop').say);
  session = fresh();
  replies.push(session.command('summary').say);
  session = fresh();
  replies.push(session.command('free').say);
  session = fresh();
  session.command('free');
  replies.push(session.command('lines').say);
  for (const say of replies) {
    const plan = planSpeech(say, has);
    assert.ok(plan.length > 0 && plan.every(part => part.clip), `a command reply would leave the coach voice: ${say} ${JSON.stringify(plan)}`);
  }
});

test('curly apostrophes share the straight solo clip', () => {
  assert.equal(soloFragmentKey('I’m'), "~i'm");
  assert.equal(soloFragmentKey('It’s'), "~it's");
  assert.equal(clipFile(soloFragmentKey('I’m')), 'voice/2907ed40.mp3');
  assert.equal(clipFile(soloFragmentKey('It’s')), 'voice/ff263c5e.mp3');
  assert.equal(fragmentKey("I'm"), soloFragmentKey('I’m'));
  const build = readFileSync(new URL('../scripts/build.mjs', import.meta.url), 'utf8');
  assert.equal(/cp\([^)]*aurora-unbaked/.test(build), false);
  assert.match(build, /not a site asset/);
});

test('clips are the one coach voice, and together stay under 48 MB', () => {
  assert.equal(COACH_VOICE, 'aurora');
  assert.equal(PRACTICE_VOICE, 'af_bella');
  const meta = JSON.parse(readFileSync(new URL('../public/voice/voice.json', import.meta.url), 'utf8'));
  assert.equal(meta.voice, COACH_VOICE);
  assert.equal(meta.speed, COACH_VOICE_SPEED);
  assert.equal(meta.rate, 24000);
  assert.equal(meta.channels, 1);
  assert.equal(meta.bitrate, '48k');
  assert.equal(meta.source, 'xai-tts');
  const total = Object.values(VOICE_CLIPS).reduce((sum, file) => sum + statSync(new URL(`../public/${file}`, import.meta.url)).size, 0);
  assert.ok(total < 48 * 1024 * 1024, `clips total ${total} bytes`);
  const fixed = fixedVoiceLines(phrases, COACH_VOICE);
  assert.equal(fixed.includes(phrases[0]), true);
  assert.equal(fixed.some(line => /match how i say this/i.test(line)), false);
  assert.equal(openingLine(phrases[0], { switched: true }), phrases[0]);
});

test('the practice voice has its own clips for cues, leads, and the same phrase bank', () => {
  const meta = JSON.parse(readFileSync(new URL('../public/voice/af_bella/voice.json', import.meta.url), 'utf8'));
  assert.equal(meta.voice, PRACTICE_VOICE);
  assert.equal(meta.speed, COACH_VOICE_SPEED);
  const spoken = [
    ...fixedVoiceLines(phrases, PRACTICE_VOICE),
    ...Object.values(PRACTICE_CUE_LIBRARY).flatMap(entry => entry.variants),
    ...Object.values(PRACTICE_SESSION_LINES),
    ...PRACTICE_LEAD_LINES
  ];
  for (const line of spoken) {
    assert.ok(hasPractice(line), `no practice clip for: ${line}`);
    const file = new URL(`../public/${clipFile(line, PRACTICE_VOICE)}`, import.meta.url);
    assert.ok(existsSync(file), `missing practice file for: ${line}`);
    assert.equal(PRACTICE_CLIPS[voiceKey(line)], clipFile(line, PRACTICE_VOICE));
  }
  const feedbackPieces = new Set(Object.values(FEEDBACK_LINES).flat()
    .flatMap(line => line.split(/'?\{word\}'?/)).map(part => fragmentWords(part).join(' ')).filter(Boolean));
  for (const line of fragmentLines(phrases)) {
    const key = `~${line}`;
    if (feedbackPieces.has(line) && !PRACTICE_CLIPS[key]) {
      if (VOICE_CLIPS[key]) assert.ok(existsSync(new URL(`../public/${VOICE_CLIPS[key]}`, import.meta.url)), key);
      continue;
    }
    assert.ok(PRACTICE_CLIPS[key], key);
    assert.ok(existsSync(new URL(`../public/${clipFile(key, PRACTICE_VOICE)}`, import.meta.url)), key);
  }
  assert.deepEqual(planSpeech('Nice.', has), [{ clip: 'Nice.' }]);
  assert.deepEqual(planSpeech('Good.', has), [{ clip: 'Good.' }]);
  assert.deepEqual(planSpeech('End up on maybe.', has), [{ clip: '~end up on' }, { clip: '~maybe' }]);
  assert.equal(planSpeech('End up on maybe.', has).some(part => part.clip === '~end'), false);
  assert.deepEqual(planSpeech('End up on the.', has), [{ clip: 'End up on the.' }]);
  assert.deepEqual(planSpeech('Keep the end up.', has), [{ clip: 'Keep the end up.' }]);
  assert.deepEqual(planSpeech('Listen.', has), [{ clip: 'Listen.' }]);
  assert.deepEqual(planSpeech('Try it again with me.', has), [{ clip: 'Try it again with me.' }]);
  assert.equal(VOICE_CLIPS["~i'm"], 'voice/2907ed40.mp3');
  assert.equal(VOICE_CLIPS["~it's"], 'voice/ff263c5e.mp3');
  const cue = PRACTICE_CUE_LIBRARY.heavy.variants[0];
  assert.deepEqual(planSpeech(`Arriving went heavy. ${cue}`, hasPractice), [{ clip: '~arriving' }, { clip: '~went heavy' }, { clip: cue }]);
  for (const phrase of phrases) {
    for (const line of [openingLine(phrase, { voice: PRACTICE_VOICE }), followUpLine({ prompt: phrase, coached: true, voice: PRACTICE_VOICE })]) {
      assert.equal(line, phrase);
      assert.deepEqual(planSpeech(line, hasPractice), [{ clip: phrase }], `practice prompt left the clip: ${line}`);
    }
  }
  const total = Object.values(PRACTICE_CLIPS).reduce((sum, file) => sum + statSync(new URL(`../public/${file}`, import.meta.url)).size, 0);
  assert.ok(total < 16 * 1024 * 1024, `practice clips total ${total} bytes`);
  // Expanded coaching lines and the new solos are Aurora-only, so the coach bank is larger.
  assert.ok(Object.keys(VOICE_CLIPS).length > Object.keys(PRACTICE_CLIPS).length);
});
