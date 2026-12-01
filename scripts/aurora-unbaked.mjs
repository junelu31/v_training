// Lists every Aurora coach line that does not already have its own clip.
// Whole lines are preferred. A solo drill word is one clip. Run from the repo root:
//   node scripts/aurora-unbaked.mjs
// Then bake with:
//   XAI_API_KEY=... SPEED=0.95 node scripts/render_aurora_tts.mjs aurora-unbaked.json
import { writeFile } from 'node:fs/promises';
import { FEEDBACK_LINES, IMPROVED_LINES, PASS_NOTES, PRAISE_LINES, TECHNIQUE_LINES, fillWord } from '../drive-cues.js';
import { drillWords } from '../drive-coach.js';
import { SESSION_LINES } from '../drive-session.js';
import { existsSync } from 'node:fs';
import { COACH_LINES, COACH_VOICE, LEAD_LINES, clipFile, fragmentWords, normalizeApostrophes, soloFragmentKey, voiceKey } from '../drive-voice.js';
import { VOICE_CLIPS } from '../drive-voice-clips.js';

globalThis.window = {};
await import('../course.js');
const drills = globalThis.window.COURSE_CONTENT.drills.filter(drill => drill.phrase);
const words = [];
const seenWords = new Set();
for (const drill of drills) {
  for (const word of drillWords(drill.phrase)) {
    const spoken = normalizeApostrophes(word);
    const key = fragmentWords(spoken).join(' ');
    if (!key || seenWords.has(key)) continue;
    seenWords.add(key);
    words.push(spoken);
  }
}

const templates = [
  ...IMPROVED_LINES,
  ...Object.values(FEEDBACK_LINES).flat(),
  ...Object.values(TECHNIQUE_LINES).flat()
];
const lines = [
  ...Object.values(SESSION_LINES),
  ...COACH_LINES,
  ...LEAD_LINES,
  ...PRAISE_LINES,
  ...Object.values(PASS_NOTES),
  'Listen.',
  'Try it again with me.'
];
for (const template of templates) {
  if (!String(template).includes('{word}')) {
    lines.push(template);
    continue;
  }
  for (const word of words) lines.push(fillWord(template, word));
}

const missing = [];
const seen = new Set();
function add(text, key) {
  const file = clipFile(key, COACH_VOICE);
  const baked = VOICE_CLIPS[key];
  if (!text || !key || seen.has(key) || (baked && existsSync(`public/${baked}`))) return;
  seen.add(key);
  missing.push({ text, key, file });
}
for (const word of words) add(word, soloFragmentKey(word));
for (const line of lines) add(normalizeApostrophes(String(line).trim()), voiceKey(normalizeApostrophes(line)));
missing.sort((a, b) => a.key.localeCompare(b.key) || a.text.localeCompare(b.text));

await writeFile('aurora-unbaked.json', `${JSON.stringify(missing, null, 2)}\n`);
const characters = missing.reduce((sum, line) => sum + line.text.length, 0);
console.log(`${missing.length} lines, ${characters} characters, ${words.length} drillable words`);
