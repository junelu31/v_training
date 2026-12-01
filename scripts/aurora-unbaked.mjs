// Lists every Aurora coach line that does not already have its own clip.
// Whole lines are preferred. A solo drill word is one clip. Run from the repo root:
//   node scripts/aurora-unbaked.mjs
// Then bake with:
//   XAI_API_KEY=... SPEED=0.95 node scripts/render_aurora_tts.mjs aurora-unbaked.json
import { writeFile } from 'node:fs/promises';
import { FEEDBACK_LINES, IMPROVED_LINES, PASS_NOTES, PRAISE_LINES, TECHNIQUE_LINES, fillWord } from '../drive-cues.js';
import { drillWords } from '../drive-coach.js';
import { SESSION_LINES } from '../drive-session.js';
import { COACH_LINES, COACH_VOICE, LEAD_LINES, clipFile, fragmentWords, voiceKey } from '../drive-voice.js';
import { VOICE_CLIPS } from '../drive-voice-clips.js';

globalThis.window = {};
await import('../course.js');
const drills = globalThis.window.COURSE_CONTENT.drills.filter(drill => drill.phrase);
const words = [];
const seenWords = new Set();
for (const drill of drills) {
  for (const word of drillWords(drill.phrase)) {
    const key = fragmentWords(word).join(' ');
    if (!key || seenWords.has(key)) continue;
    seenWords.add(key);
    words.push(word);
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
  if (!text || !key || seen.has(key) || VOICE_CLIPS[key]) return;
  seen.add(key);
  missing.push({ text, key, file });
}
for (const word of words) {
  const key = `~${fragmentWords(word).join(' ')}`;
  add(word, key);
}
for (const line of lines) add(String(line).trim(), voiceKey(line));
missing.sort((a, b) => a.key.localeCompare(b.key) || a.text.localeCompare(b.text));

await writeFile('aurora-unbaked.json', `${JSON.stringify(missing, null, 2)}\n`);
const characters = missing.reduce((sum, line) => sum + line.text.length, 0);
console.log(`${missing.length} lines, ${characters} characters, ${words.length} drillable words`);
