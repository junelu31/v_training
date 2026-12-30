// Headless Drive coach for the native iPhone app.
// Grading, phrases, clips, and session rules come from the same modules as the web app.
// Microphone capture, clip playback, and the audio session stay in Swift.

import { SAMPLE_RATE, createTurnDetector, resampleLinear } from '../../drive-dsp.js';
import {
  classifyUtterance,
  clipSliceForWord,
  conversationTimings,
  createCoachSession,
  expectedVoicedMs,
  followUpLine,
  gradeWordTake,
  localizedDrillWords,
  matchCommand,
  matchVoiceRequest,
  openingLine,
  parseEar,
  passNote,
  phraseDifficulty,
  MAX_PHRASE_ATTEMPTS,
  MAX_WORD_TRIES,
  shouldLeavePhrase,
  orderPracticePhrases
} from '../../drive-coach.js';
import { CONVERSATION_NOISY_CAP, CONVERSATION_NOISY_LINE } from '../../drive-conversation.js';
import { praiseLine } from '../../drive-cues.js';
import { readPracticeMode, writePracticeMode } from '../../drive-launch.js';
import {
  cacheContour,
  cachedContour,
  extractContours,
  readLiveHop,
  readPitchLane,
  writePitchLane
} from '../../drive-pitch-lane.js';
import { readTurn } from '../../drive-session.js';
import {
  COACH_VOICE,
  DRIVE_VOICES,
  PRACTICE_VOICE,
  planSpeech,
  readDriveVoice,
  speechHasClip,
  voiceKey,
  writeDriveVoice
} from '../../drive-voice.js';
import { BREATH_GAP_SECONDS, BREATH_SECONDS, breathSamples, readBreathCue, shouldCueBreath, writeBreathCue } from '../../drive-breath.js';
import { clipPlaybackGain } from '../../drive-clip-gains.js';
import { PRACTICE_CLIPS, VOICE_CLIPS } from '../../drive-voice-clips.js';
import { keepDriveLog, mergeState, normalizeState, selectDrive, trimHistory } from '../../client-logic.js';
import { applyCoachLine, commandUsesCoachVoice, planCoachTurn } from '../../drive-ui.js';

const PRESETS = {
  bright: { name: 'Bright femme', pitch: [190, 245], brightness: [-6, -2], movement: [4, 10], weights: { pitch: 0.25, brightness: 0.35, movement: 0.22, ease: 0.18 } },
  balanced: { name: 'Balanced femme', pitch: [160, 210], brightness: [-16, -10], movement: [3, 9], weights: { pitch: 0.25, brightness: 0.35, movement: 0.22, ease: 0.18 } },
  mature: { name: 'Mature & warm', pitch: [155, 205], brightness: [-10, -6], movement: [2, 7], weights: { pitch: 0.2, brightness: 0.38, movement: 0.2, ease: 0.22 } },
  tomboy: { name: 'Tomboyish femme', pitch: [145, 195], brightness: [-10, -5], movement: [2, 7], weights: { pitch: 0.15, brightness: 0.42, movement: 0.2, ease: 0.23 } },
  ramona: { name: 'Ramona-inspired', pitch: [145, 195], brightness: [-10, -5], movement: [2, 7], weights: { pitch: 0.15, brightness: 0.42, movement: 0.2, ease: 0.23 } }
};

const memoryStorage = (() => {
  const data = new Map();
  return {
    getItem(key) { return data.has(key) ? data.get(key) : null; },
    setItem(key, value) { data.set(String(key), String(value)); }
  };
})();

let accountState = defaultState();
let session = null;
let detector = null;
let practiceMode = 'phrases';
let driveVoiceId = COACH_VOICE;
let lastFeedback = '';
let lastPraiseLine = '';
let lastCoachLine = '';
let statusHeld = false;
let speaking = false;
let judging = false;
let userPaused = false;
let practiceOver = false;
let pendingTurn = null;
let laneEnabled = false;
let laneTarget = null;
let laneLive = [];
let laneOnset = null;
let laneHeld = { f2: null, h1h2: null };
let laneRing = [];
let laneRingSamples = 0;
const laneHop = Math.round(SAMPLE_RATE * 0.16);

function defaultState() {
  return normalizeState({
    goal: 'balanced',
    attempts: [],
    completed: [],
    saveAudio: false,
    rate: 0.88,
    voice: '',
    sessionStarted: null,
    driveLog: [],
    baselineAttemptId: null,
    pausedSession: null
  });
}

function course() {
  return globalThis.COURSE_CONTENT || globalThis.window?.COURSE_CONTENT || { drills: [], weeks: [], drives: [] };
}

function allCourseSessions() {
  const weeks = course().weeks || [];
  return weeks.flatMap(week => (week.sessions || []).map((item, dayIndex) => ({
    ...item,
    id: `w${week.number}d${dayIndex + 1}`,
    week: week.number,
    activities: (item.drills || []).map((drill, index) => ({ id: `w${week.number}d${dayIndex + 1}-${index + 1}`, drill }))
  })));
}

function sessionComplete(item) {
  const completed = accountState.completed || [];
  return (item.activities || []).every(activity => completed.some(row => row.activity === activity.id));
}

function currentDrive() {
  const sessions = allCourseSessions();
  const current = sessions.find(item => !sessionComplete(item)) || sessions.at(-1);
  return selectDrive(course().drives, {
    week: current?.week,
    courseComplete: sessions.length > 0 && sessions.every(sessionComplete),
    date: new Date()
  });
}

function driveLines() {
  const drive = currentDrive();
  const drills = course().drills || [];
  const phrases = (drive?.lines || []).map(id => drills.find(item => item.id === id)?.phrase).filter(Boolean);
  return orderPracticePhrases(phrases);
}

function goal() {
  return PRESETS[accountState.goal] || PRESETS.balanced;
}

function clipBank() {
  return driveVoiceId === PRACTICE_VOICE ? PRACTICE_CLIPS : VOICE_CLIPS;
}

function clipIn(bank, key) {
  return bank[String(key).startsWith('~') ? key : voiceKey(key)] || '';
}

function spokenLine(turn, local, voice = COACH_VOICE) {
  if (turn?.tooNoisy || turn?.reason === 'noise') return local?.feedback?.text || readTurn(turn, voice).text || '';
  if (local?.feedback?.spoken && local.feedback.text) return local.feedback.text;
  if (typeof turn?.lineCue === 'string' && turn.lineCue) return turn.lineCue;
  const take = readTurn(turn, voice);
  if (take.text) return take.text;
  return '';
}

function voicedExpectation() {
  if (!session) return 0;
  const mode = session.status().mode;
  if (mode === 'conversation') return 0;
  const drill = session.wordDrillStatus?.();
  if (drill?.word) return expectedVoicedMs(drill.word);
  return expectedVoicedMs(session.prompt());
}

function progressLabel() {
  if (practiceOver || !session) return '';
  const status = session.status();
  if (status.wordDrill) {
    const upcoming = Math.min((status.wordTries || 0) + 1, MAX_WORD_TRIES);
    return `Try ${upcoming} of ${MAX_WORD_TRIES}`;
  }
  const phrase = session.prompt();
  if (!phrase || status.mode !== 'lines') return '';
  const { band } = phraseDifficulty(phrase);
  const label = band === 'easy' ? 'Easy' : band === 'medium' ? 'Medium' : 'Hard';
  const upcoming = Math.min((status.lineAttempts || 0) + 1, MAX_PHRASE_ATTEMPTS);
  const place = Math.min(status.lineIndex + 1, status.lineCount || status.lineIndex + 1);
  return `${label} · phrase ${place} of ${status.lineCount} · try ${upcoming} of ${MAX_PHRASE_ATTEMPTS}`;
}

function snapshot(extra = {}) {
  const status = session?.status?.() || {};
  return {
    line: extra.line ?? (session?.prompt?.() || 'Free talk whenever you are ready.'),
    sub: extra.sub ?? lastFeedback,
    heard: extra.heard ?? '',
    progress: progressLabel(),
    voice: driveVoiceId,
    voiceButton: DRIVE_VOICES[driveVoiceId]?.switchTo || 'Switch voice',
    practiceMode,
    paused: Boolean(status.paused),
    stopped: Boolean(status.stopped) || practiceOver,
    conversation: status.mode === 'conversation',
    wordDrill: status.wordDrill || '',
    focus: laneEnabled,
    breath: readBreathCue(memoryStorage),
    commands: status.mode === 'conversation'
      ? 'Answer in your own words. A two second pause, or Done talking, ends the answer. You can say next, pause, switch voice, or end practice.'
      : 'You can say next phrase, say it again, pause, how am I doing, switch voice, Aurora, Bella, or end practice. End practice stops the session.',
    ...extra
  };
}

function ensureDetector() {
  const conversing = practiceMode === 'conversation';
  detector = createTurnDetector({
    sampleRate: SAMPLE_RATE,
    onTurn,
    ...(conversing ? { maxTurnSec: 28, endSilenceMs: 2000 } : {})
  });
  detector.setExpectation(voicedExpectation());
}

function onTurn(turn) {
  if (!session || speaking || judging || (session.status().paused && !userPaused)) return;
  pendingTurn = turn;
  judging = true;
  detector?.setSpeaking(true);
  if (typeof globalThis.LiltNativeTurn === 'function') globalThis.LiltNativeTurn();
}

function drainLane() {
  if (!laneEnabled || laneRingSamples < laneHop) return;
  const hop = new Float32Array(laneHop);
  let filled = 0;
  while (filled < laneHop && laneRing.length) {
    const head = laneRing[0];
    const take = Math.min(head.length, laneHop - filled);
    hop.set(head.subarray(0, take), filled);
    filled += take;
    if (take === head.length) {
      laneRing.shift();
      laneRingSamples -= head.length;
    } else {
      laneRing[0] = head.subarray(take);
      laneRingSamples -= take;
    }
  }
  if (filled < laneHop) return;
  const reading = readLiveHop(hop, SAMPLE_RATE, { ...laneHeld, measureFormant: true });
  if (Number.isFinite(reading.f2)) laneHeld.f2 = reading.f2;
  if (Number.isFinite(reading.h1h2)) laneHeld.h1h2 = reading.h1h2;
  if (!reading.voiced) return;
  const now = Date.now() / 1000;
  if (laneOnset == null) laneOnset = now;
  laneLive.push({ t: now - laneOnset, hz: reading.hz, f2: laneHeld.f2, h1h2: laneHeld.h1h2 });
  if (laneLive.length > 900) laneLive.splice(0, laneLive.length - 900);
}

function applyAccount(raw) {
  const next = raw && typeof raw === 'object' ? raw : {};
  accountState = normalizeState({ ...defaultState(), ...next });
  if (!Array.isArray(accountState.driveLog)) accountState.driveLog = [];
  if (!Array.isArray(accountState.attempts)) accountState.attempts = [];
  if (!Array.isArray(accountState.completed)) accountState.completed = [];
  return accountState;
}

const api = {
  sampleRate: SAMPLE_RATE,
  configure(options = {}) {
    if (options.state) applyAccount(options.state);
    if (options.voice) driveVoiceId = writeDriveVoice(memoryStorage, options.voice);
    else driveVoiceId = readDriveVoice(memoryStorage);
    if (options.practiceMode) practiceMode = writePracticeMode(memoryStorage, options.practiceMode);
    else practiceMode = readPracticeMode(memoryStorage);
    if (typeof options.focus === 'boolean') laneEnabled = writePitchLane(memoryStorage, options.focus);
    else laneEnabled = readPitchLane(memoryStorage);
    if (typeof options.breath === 'boolean') writeBreathCue(memoryStorage, options.breath);
    return this.ui();
  },
  ui() {
    return snapshot();
  },
  driveConfig() {
    const drive = currentDrive();
    return {
      lines: driveLines(),
      routineId: drive?.id || 'week-1',
      plannedMinutes: 30,
      goal: goal(),
      title: drive?.title || 'Drive'
    };
  },
  start() {
    practiceOver = false;
    userPaused = false;
    lastFeedback = '';
    lastPraiseLine = '';
    lastCoachLine = '';
    statusHeld = false;
    judging = false;
    speaking = false;
    pendingTurn = null;
    laneLive = [];
    laneOnset = null;
    const conversing = practiceMode === 'conversation';
    const config = this.driveConfig();
    session = createCoachSession({
      plannedMinutes: config.plannedMinutes,
      routineId: config.routineId,
      lines: conversing ? [] : config.lines,
      now: Date.now(),
      practice: conversing ? 'conversation' : 'phrases'
    });
    ensureDetector();
    const opening = openingLine(session.prompt(), { resumed: false, voice: driveVoiceId });
    return {
      opening,
      prompt: session.prompt() || 'Free talk whenever you are ready.',
      ui: snapshot({ line: session.prompt() || 'Free talk whenever you are ready.', sub: 'I am listening.' })
    };
  },
  pushSamples(samples, sampleRate = SAMPLE_RATE) {
    if (!detector || !samples?.length) return { rms: 0 };
    const pcm = sampleRate === SAMPLE_RATE ? samples : resampleLinear(samples, sampleRate, SAMPLE_RATE);
    detector.setExpectation(voicedExpectation());
    detector.push(pcm);
    if (!speaking && laneEnabled) {
      laneRing.push(pcm);
      laneRingSamples += pcm.length;
      while (laneRingSamples > SAMPLE_RATE && laneRing.length > 1) laneRingSamples -= laneRing.shift().length;
      drainLane();
    }
    let sum = 0;
    for (let i = 0; i < pcm.length; i++) sum += pcm[i] * pcm[i];
    return { rms: Math.sqrt(sum / pcm.length) };
  },
  setSpeaking(active) {
    speaking = Boolean(active);
    detector?.setSpeaking(speaking);
    if (!speaking && !judging) detector?.setSpeaking(false);
  },
  takeTurn() {
    const turn = pendingTurn;
    if (!turn) return null;
    const samples = turn.samples instanceof Float32Array ? turn.samples : new Float32Array(turn.samples || []);
    return {
      sampleRate: turn.sampleRate || SAMPLE_RATE,
      tooNoisy: Boolean(turn.tooNoisy),
      reason: turn.reason || '',
      hopVoicedMs: turn.hopVoicedMs || 0,
      samples
    };
  },
  plan(cloud = {}) {
    const turn = pendingTurn;
    pendingTurn = null;
    if (!session || !turn) {
      judging = false;
      detector?.setSpeaking(false);
      return { type: 'ignored', ui: snapshot() };
    }
    if (Array.isArray(cloud.words) && cloud.words.length) {
      turn.wordTimings = cloud.words;
      if (!Array.isArray(turn.timings) || !turn.timings.length) turn.timings = cloud.words;
    }
    const plan = planCoachTurn({
      session,
      turn,
      heard: cloud.transcript || '',
      ear: cloud.ear ? parseEar(cloud.ear) : null,
      goal: goal(),
      at: Date.now(),
      statusHeld,
      voice: driveVoiceId,
      lastPraise: lastPraiseLine,
      lastLine: lastCoachLine
    });
    judging = false;
    if (!speaking) detector?.setSpeaking(false);
    return this.finishPlan(plan);
  },
  finishPlan(plan) {
    if (!plan || plan.type === 'ignored') {
      return { ...plan, type: 'ignored', speak: [], ui: snapshot({ heard: plan?.heardLine || '' }) };
    }
    if (plan.type === 'voice') {
      driveVoiceId = writeDriveVoice(memoryStorage, plan.voice);
      const speak = [];
      if (plan.confirm) speak.push({ text: plan.confirm, coach: true });
      if (plan.say) speak.push({ text: plan.say, coach: false });
      return {
        ...plan,
        speak,
        ui: snapshot({ line: plan.showLine, sub: plan.confirm || '', heard: plan.heardLine || 'Heard you.' })
      };
    }
    if (plan.type === 'command') {
      const result = plan.result || {};
      if (result.type === 'pause') userPaused = true;
      if (result.type === 'resume') userPaused = false;
      const speak = [];
      if (result.say && commandUsesCoachVoice(result)) speak.push({ text: result.say, coach: true });
      else if (result.say) speak.push({ text: result.say, coach: false });
      const stopped = result.type === 'stop' || result.finished;
      let entry = result.entry || null;
      if (stopped) {
        practiceOver = true;
        session?.markEnded?.();
        entry = entry || session?.finalEntry?.();
      }
      return {
        ...plan,
        speak,
        stopped,
        entry,
        save: entry,
        wrap: stopped ? session?.wrapUp?.() : null,
        ui: snapshot({
          line: result.wordOnly ? (result.say || '') : (plan.showLine || session?.prompt?.() || ''),
          sub: result.wordOnly ? `Word practice: ${result.say}` : lastFeedback,
          heard: plan.heardLine || 'Heard you.'
        })
      };
    }
    if (plan.type === 'word') {
      const speak = [];
      if (plan.resumePhrase) {
        if (plan.cue) speak.push({ text: plan.cue, coach: true });
        if (plan.model && plan.model !== plan.cue) speak.push({ text: plan.model, coach: false });
      } else if (plan.model) {
        if (plan.feedbackText) speak.push({ text: plan.feedbackText, coach: true, standIn: false });
        speak.push({ text: plan.model, coach: true });
      }
      return {
        ...plan,
        speak,
        checkpoint: Boolean(plan.checkpoint),
        ui: snapshot({
          line: plan.showLine,
          sub: [plan.showSub, plan.feedbackText].filter(Boolean).join(' '),
          heard: plan.heardLine || ''
        })
      };
    }
    statusHeld = Boolean(plan.statusHeld);
    lastFeedback = plan.showSub || '';
    const speak = [];
    if (plan.praise) {
      lastPraiseLine = plan.praise;
      speak.push({ text: plan.passNote ? `${plan.praise} ${plan.passNote}` : plan.praise, coach: true });
    }
    if (plan.feedbackText) {
      lastCoachLine = plan.feedbackText;
      speak.push({ text: plan.feedbackText, coach: true });
    }
    for (const line of plan.extra || []) speak.push({ text: line, coach: true });
    if (plan.cue) speak.push({ text: plan.cue, coach: true });
    if (plan.follow) speak.push({ text: plan.follow, coach: false, slice: plan.slice || null });
    let entry = null;
    let wrap = null;
    if (plan.finished && session) {
      session.markEnded();
      entry = session.finalEntry(Date.now());
      practiceOver = true;
      wrap = session.wrapUp();
      speak.push({ text: 'Stopping. I saved this drive.', coach: true });
    } else if (plan.checkpoint) {
      entry = session?.logEntry?.() || null;
    }
    return {
      ...plan,
      speak,
      entry,
      save: entry,
      wrap,
      stopped: Boolean(plan.finished),
      ui: snapshot({
        line: plan.finished ? '' : (plan.showLine || ''),
        sub: lastFeedback,
        heard: plan.heardLine || ''
      })
    };
  },
  speechPlan(text, coach = false) {
    const bank = coach ? VOICE_CLIPS : clipBank();
    const has = speechHasClip(text, key => Boolean(clipIn(bank, key)));
    return planSpeech(text, has).map(part => {
      if (part.clip) {
        const path = clipIn(bank, part.clip);
        return { clip: part.clip, path, gain: path ? clipPlaybackGain(path) : 1, coach: Boolean(coach) };
      }
      return { text: part.text, coach: Boolean(coach) };
    });
  },
  wantsBreath(text) {
    return shouldCueBreath(text, session?.prompt?.() || '', readBreathCue(memoryStorage));
  },
  breathClip(sampleRate = 48000) {
    const frames = Math.max(1, Math.round(sampleRate * BREATH_SECONDS));
    const gap = Math.max(0, Math.round(sampleRate * BREATH_GAP_SECONDS));
    const breath = breathSamples(frames, sampleRate);
    const out = new Float32Array(frames + gap);
    out.set(breath, 0);
    return out;
  },
  clipUrl(key, coach = false) {
    const bank = coach ? VOICE_CLIPS : clipBank();
    return clipIn(bank, key);
  },
  auroraStandIns() {
    const phrase = session?.prompt?.() || '';
    const urls = [];
    const phraseUrl = phrase ? clipIn(VOICE_CLIPS, phrase) : '';
    if (phraseUrl) urls.push(phraseUrl);
    for (const line of ['Again.', 'Listen.', 'Try it again with me.']) {
      const url = clipIn(VOICE_CLIPS, line);
      if (url && !urls.includes(url)) urls.push(url);
    }
    return urls;
  },
  contourForClip(samples, sampleRate, url) {
    const known = url ? cachedContour(url) : null;
    if (known) {
      laneTarget = known;
      laneLive = [];
      laneOnset = null;
      return known;
    }
    const contour = extractContours(samples, sampleRate);
    if (url) cacheContour(url, contour);
    laneTarget = contour;
    laneLive = [];
    laneOnset = null;
    return contour;
  },
  lane() {
    return {
      enabled: laneEnabled,
      target: laneTarget,
      live: laneLive.slice(),
      floorHz: 160
    };
  },
  setFocus(on) {
    laneEnabled = writePitchLane(memoryStorage, on);
    if (!laneEnabled) {
      laneLive = [];
      laneRing = [];
      laneRingSamples = 0;
    }
    return laneEnabled;
  },
  setBreath(on) {
    return writeBreathCue(memoryStorage, on);
  },
  setVoice(id, announce = false) {
    const next = id === PRACTICE_VOICE ? PRACTICE_VOICE : COACH_VOICE;
    const changed = next !== driveVoiceId;
    driveVoiceId = writeDriveVoice(memoryStorage, next);
    if (!announce || !changed || !session || session.status().stopped) {
      return { changed, speak: [], ui: snapshot() };
    }
    const line = openingLine(session.prompt(), { resumed: true, voice: driveVoiceId, switched: driveVoiceId === COACH_VOICE });
    return {
      changed,
      speak: [{ text: line, coach: false }],
      ui: snapshot({ line: session.prompt() || 'Free talk whenever you are ready.', sub: line !== session.prompt() ? line : lastFeedback })
    };
  },
  toggleVoice() {
    return this.setVoice(driveVoiceId === PRACTICE_VOICE ? COACH_VOICE : PRACTICE_VOICE, true);
  },
  setPracticeMode(mode) {
    if (session && !session.status().stopped) return practiceMode;
    practiceMode = writePracticeMode(memoryStorage, mode);
    return practiceMode;
  },
  finishAnswer() {
    if (!session || session.status().mode !== 'conversation' || speaking || judging) return false;
    detector?.flush();
    return true;
  },
  pauseFromInterrupt() {
    if (!session || session.status().stopped || userPaused) return;
    session.interrupt?.('audio');
  },
  resumeFromInterrupt() {
    if (!session || session.status().stopped || userPaused) return;
    session.resumeAfterInterrupt?.();
  },
  endPractice() {
    if (practiceOver) {
      return { already: true, entry: session?.finalEntry?.() || null, wrap: session?.wrapUp?.() || null, ui: snapshot() };
    }
    if (!session || session.status().stopped) return { already: true, entry: null, wrap: null, ui: snapshot() };
    const result = session.command('stop', Date.now());
    practiceOver = true;
    session.markEnded?.();
    const wrap = session.wrapUp?.() || { achieved: 0, attempted: 0, problems: [] };
    const questions = session.status?.().mode === 'conversation';
    const line = wrap.attempted
      ? `${wrap.achieved} of ${wrap.attempted} ${questions ? 'questions on target' : 'phrases achieved'}`
      : (questions ? 'No questions yet' : 'No phrases yet');
    return {
      already: false,
      say: result.say || 'Stopping. I saved this drive.',
      entry: result.entry || session.finalEntry(),
      wrap,
      ui: snapshot({
        line,
        sub: questions
          ? 'On target means the answer had no coaching note and was not too noisy. Attempted means you answered.'
          : 'Achieved means the phrase passed: a take with no coaching note, and not too noisy to judge. Attempted means you spoke that phrase at least once.',
        stopped: true
      })
    };
  },
  checkpoint() {
    const entry = session?.logEntry?.();
    if (!entry) return { entry: null, flushed: [] };
    const flushed = session.flushSaves(true);
    return { entry, flushed: flushed.sent || [] };
  },
  mergeAccount(server, local) {
    return trimHistory(mergeState(applyAccount(server), local && typeof local === 'object' ? local : {}));
  },
  prepareSave(state) {
    return trimHistory(state && typeof state === 'object' ? state : accountState);
  },
  rememberDrive(entry) {
    if (!keepDriveLog(entry)) return accountState;
    if (!Array.isArray(accountState.driveLog)) accountState.driveLog = [];
    const index = accountState.driveLog.findIndex(item => item.id === entry.id);
    if (index >= 0) accountState.driveLog[index] = entry;
    else accountState.driveLog.push(entry);
    accountState = trimHistory(accountState);
    return accountState;
  },
  account() {
    return accountState;
  },
  feedTest(samples, sampleRate = SAMPLE_RATE) {
    const pcm = sampleRate === SAMPLE_RATE ? samples : resampleLinear(samples, sampleRate, SAMPLE_RATE);
    detector?.push(pcm);
    detector?.push(new Float32Array(SAMPLE_RATE));
  }
};

globalThis.LiltDrive = api;
export default api;
