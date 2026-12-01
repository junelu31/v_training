import { SAMPLE_RATE, createTurnDetector, resampleLinear } from './drive-dsp.js';
import { classifyUtterance, clipSliceForWord, conversationTimings, createCoachSession, expectedVoicedMs, followUpLine, gradeWordTake, localizedDrillWords, matchCommand, matchVoiceRequest, openingLine, parseEar, passNote, phraseDifficulty, MAX_PHRASE_ATTEMPTS, MAX_WORD_TRIES, shouldLeavePhrase } from './drive-coach.js';
import { CONVERSATION_NOISY_CAP, CONVERSATION_NOISY_LINE } from './drive-conversation.js';
import { praiseLine } from './drive-cues.js';
import { readPracticeMode, writePracticeMode } from './drive-launch.js';
import { releaseDriveAudio } from './drive-audio-release.js';
import { cacheContour, cachedContour, createPitchLane, extractContours, readPitchLane, writePitchLane } from './drive-pitch-lane.js';
import { createDriveSession, readTurn } from './drive-session.js';
import { applyVisibility, awakeLabel, createStayAwake } from './drive-wake.js';
import { COACH_VOICE, DRIVE_VOICES, DRIVE_VOICE_ORDER, PRACTICE_VOICE, planSpeech, readDriveVoice, speechHasClip, voiceKey, writeDriveVoice } from './drive-voice.js';
import { BREATH_GAP_SECONDS, BREATH_SECONDS, breathSamples, prependBreath, readBreathCue, shouldCueBreath } from './drive-breath.js';
import { DEVICE_SPEECH_VOLUME, clipPlaybackGain, gainForBuffer, scaleBuffer } from './drive-clip-gains.js';
import { PRACTICE_CLIPS, VOICE_CLIPS } from './drive-voice-clips.js';
import { afterMicRequest, bufferPlayed, interruptionHeld, micFailureCopy, mixChannels, needsDirectScriptCapture, onContextState, PLAYBACK_CUT_MS, startupCoversInterruption, usePlayAndRecord } from './drive-mic-start.js';

export { createDriveSession };

/** Coaching replies stay on Aurora. A practice sentence uses the selected voice. A drill-word repeat uses the Aurora word clip. */
export function commandUsesCoachVoice(result = {}) {
  if (result.wordOnly) return true;
  if (result.finished) return true;
  return result.type === 'pause' || result.type === 'resume' || result.type === 'stop' || result.type === 'summary' || result.type === 'free';
}

let audioContext = null;
let silentGain = null;
let detector = null;
let session = null;
let practiceMode = 'phrases';
let audioReleased = false;
let pitchLane = null;
let deviceChangeHandler = null;
let startDrive = () => {};
let speaking = false;
let activeSource = null;
let sourceNode = null;
let processor = null;
let stream = null;
let savedDeps = null;
let fileTest = false;
let lastFeedback = '';
let lastPraiseLine = '';
let lastCoachLine = '';
let statusHeld = false;
let guideRetired = false;
let clock = null;
let userPaused = false;
let hiddenByPage = false;
let contextBound = false;
let micGeneration = 0;
let captureScratch = new Float32Array(0);
let stayAwake = null;
let visibilityHandler = null;
let pagehideBound = false;
let workletReady = null;
let awaitingPermission = false;
let driveVoiceId = COACH_VOICE;
// Looping silence started in the Start tap. iPhone drops the script processor
// when the one-shot prompt ends, so this source has to outlive every clip.
let captureClock = null;
const clipBuffers = new WeakMap();
let judging = false;
let practiceOver = false;
let speechToken = 0;
const SPEECH_TAIL_MS = 250;
let levelFrame = 0;
let levelPeak = 0;
const TURN_TIMEOUT_MS = 6000;
// How long a resume() may sit on the permission sheet before this attempt gives up.
// The caller speaks the line again after the sheet closes.
const RESUME_WAIT_MS = 12000;
const FLOW_MS = 1200;
let micOpenedAt = 0;
let lastFrameAt = 0;
let starting = false;
let recovering = null;
let routePauseTimer = null;
// Far below the noise floor. Zero is dropped by Safari, so the capture graph never runs.
const KEEP_ALIVE_GAIN = 0.0001;
const RAW_MIC = { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 };

function clearRoutePause() {
  if (!routePauseTimer) return;
  clearTimeout(routePauseTimer);
  routePauseTimer = null;
}

function el(id) {
  return document.getElementById(id);
}

function show(line, sub = '') {
  const overlay = el('coachOverlay');
  if (!overlay) return;
  const wasHidden = overlay.hidden;
  overlay.hidden = false;
  hideTapGate();
  const lineNode = el('coachLine');
  if (lineNode) lineNode.textContent = line;
  el('coachSub').textContent = sub;
  paintDriveVoice();
  paintProgress();
  const guide = el('coachGuide');
  if (lastFeedback) guideRetired = true;
  if (guide) guide.hidden = guideRetired;
  if (wasHidden) overlay.focus();
}

function paintProgress() {
  const node = el('coachProgress');
  if (!node) return;
  if (practiceOver || !session) {
    node.textContent = '';
    return;
  }
  const status = session.status();
  if (status.wordDrill) {
    const upcoming = Math.min((status.wordTries || 0) + 1, MAX_WORD_TRIES);
    node.textContent = `Try ${upcoming} of ${MAX_WORD_TRIES}`;
    return;
  }
  const phrase = session.prompt();
  if (!phrase || status.mode !== 'lines') {
    node.textContent = '';
    return;
  }
  const { band } = phraseDifficulty(phrase);
  const label = band === 'easy' ? 'Easy' : band === 'medium' ? 'Medium' : 'Hard';
  const upcoming = Math.min((status.lineAttempts || 0) + 1, MAX_PHRASE_ATTEMPTS);
  const place = Math.min(status.lineIndex + 1, status.lineCount || status.lineIndex + 1);
  node.textContent = `${label} · phrase ${place} of ${status.lineCount} · try ${upcoming} of ${MAX_PHRASE_ATTEMPTS}`;
}

function voicedExpectation() {
  if (!session) return 0;
  const mode = session.status().mode;
  if (mode === 'conversation') return 0;
  const drill = session.wordDrillStatus?.();
  if (drill?.word) return expectedVoicedMs(drill.word);
  return expectedVoicedMs(session.prompt());
}

function showHeard(text) {
  const node = el('coachHeard');
  if (node) node.textContent = text;
}

function showLevel(rms) {
  levelPeak = Math.max(levelPeak, rms);
  if (levelFrame || typeof requestAnimationFrame !== 'function') return;
  levelFrame = requestAnimationFrame(() => {
    levelFrame = 0;
    const bar = el('coachLevel');
    // About -50 dBFS reads as empty and -10 dBFS as full.
    const db = 20 * Math.log10(levelPeak + 1e-9);
    if (bar) bar.style.transform = `scaleX(${Math.max(0, Math.min(1, (db + 50) / 40)).toFixed(3)})`;
    levelPeak = 0;
  });
}

function showAwake(mode) {
  const node = el('coachAwake');
  if (!node) return;
  const label = awakeLabel(mode);
  node.hidden = !label;
  node.textContent = label;
}

function stayVideo() {
  const video = el('coachStayAwake');
  if (!video) return null;
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute('playsinline', '');
  video.loop = true;
  return video;
}

function ensureStayAwake() {
  if (stayAwake) return stayAwake;
  stayAwake = createStayAwake({
    requestWakeLock() {
      if (!navigator.wakeLock?.request) return Promise.reject(new Error('Wake Lock is unavailable'));
      return navigator.wakeLock.request('screen');
    },
    playVideo() {
      const video = stayVideo();
      if (!video) return Promise.reject(new Error('No stay-awake video'));
      return video.play();
    },
    pauseVideo() {
      stayVideo()?.pause();
    },
    isVideoPlaying() {
      const video = stayVideo();
      return !!video && !video.paused && !video.ended;
    },
    isVisible() {
      return document.visibilityState === 'visible';
    },
    onMode(mode) {
      showAwake(mode);
    }
  });
  return stayAwake;
}

function ensureContext() {
  if (audioReleased) return null;
  if (!audioContext) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    // Hardware rate. Coach clips play on this same context, and a forced 16 kHz
    // context would dull the voice she is matching. The turn detector resamples.
    audioContext = new Ctor();
  }
  if (!contextBound) {
    contextBound = true;
    const picture = () => ({
      state: audioContext.state,
      covered: startupCoversInterruption({ awaitingPermission, starting, micOpenedAt, now: Date.now() }),
      hidden: hiddenByPage || document.visibilityState === 'hidden',
      stopped: false,
      userPaused,
      paused: Boolean(session?.status?.().paused)
    });
    // Look again while the route stays down. A flicker ends before this and is ignored.
    // A drop that begins during startup is paused only once startup no longer covers it.
    const scheduleRouteCheck = () => {
      if (routePauseTimer) return;
      routePauseTimer = setTimeout(() => {
        routePauseTimer = null;
        if (!session || session.status().stopped || !audioContext) return;
        const still = onContextState(picture());
        if (still === 'pause') {
          session.interrupt(audioContext.state);
          show('The coach is paused.', 'Audio was interrupted. It resumes when the route is back.');
        } else if (still === 'resume-only') scheduleRouteCheck();
      }, PLAYBACK_CUT_MS);
      routePauseTimer.unref?.();
    };
    audioContext.onstatechange = () => {
      if (!session || session.status().stopped) return;
      const action = onContextState(picture());
      // resume() during the sheet resolves when the sheet goes away, which is what lets speech start.
      if (action === 'resume-only' || action === 'pause') {
        audioContext.resume().catch(() => {});
        scheduleRouteCheck();
        return;
      }
      clearRoutePause();
      if (action === 'resume-session') {
        session.resumeAfterInterrupt();
        show(session.prompt() || 'The coach is listening.', lastFeedback);
      }
    };
  }
  return audioContext;
}

function armPlayAndRecord() {
  usePlayAndRecord(typeof navigator === 'undefined' ? null : navigator.audioSession);
}

async function context() {
  const ctx = ensureContext();
  if (!ctx) return null;
  armPlayAndRecord();
  if (ctx.state !== 'running') await ctx.resume().catch(() => {});
  return ctx;
}

// Called synchronously from the Start tap, before getUserMedia. The silent buffer
// unlocks this context so a clip can start after the permission sheet without another tap.
function armOutput(ctx) {
  armPlayAndRecord();
  let pending;
  try { pending = ctx.resume(); } catch (error) { pending = Promise.reject(error); }
  if (pending && typeof pending.catch === 'function') pending.catch(() => {});
  try {
    const rate = ctx.sampleRate || SAMPLE_RATE;
    const buffer = ctx.createBuffer(1, Math.max(1, Math.round(rate * 0.02)), rate);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start();
  } catch { /* the context is already unlocked, or it is closing */ }
  // Started inside the tap, before the prompt. The buffer above is a one-shot and
  // ends immediately. On iPhone the script processor stops with it.
  if (needsDirectScriptCapture(navigator.userAgent || '', navigator.platform || '', navigator.maxTouchPoints || 0)) {
    try { ensureCaptureClock(ctx); } catch { /* the context is closing */ }
  }
  return pending;
}

function ensureCaptureClock(ctx) {
  if (captureClock && captureClock.context === ctx) return captureClock;
  const rate = ctx.sampleRate || SAMPLE_RATE;
  const buffer = ctx.createBuffer(1, Math.max(1, Math.round(rate * 0.02)), rate);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.start();
  captureClock = source;
  return source;
}

function outputGain(ctx) {
  if (!silentGain || silentGain.context !== ctx) {
    silentGain?.disconnect();
    silentGain = ctx.createGain();
    silentGain.gain.value = KEEP_ALIVE_GAIN;
    silentGain.connect(ctx.destination);
  }
  return silentGain;
}

function releaseGraph() {
  clearRoutePause();
  micGeneration += 1;
  processor?.disconnect();
  sourceNode?.disconnect();
  processor = null;
  sourceNode = null;
  stream?.getTracks().forEach(track => track.stop());
  stream = null;
}

async function suspendAudio() {
  if (audioContext && audioContext.state === 'running') await audioContext.suspend();
}

function clipBank() {
  return driveVoiceId === PRACTICE_VOICE ? PRACTICE_CLIPS : VOICE_CLIPS;
}

function clipIn(bank, key) {
  return bank[String(key).startsWith('~') ? key : voiceKey(key)];
}

// Fragment keys start with ~ and are already normalized.
function clipUrl(key) {
  return clipIn(clipBank(), key);
}

function hasClip(key) {
  return Boolean(clipUrl(key));
}

// Clips play through the AudioContext unlocked by the Start tap. An HTML audio
// element is paused by the mic permission sheet and does not resume on its own,
// and a later play() is blocked once that tap's activation is gone.
function bufferFor(ctx, url) {
  let cache = clipBuffers.get(ctx);
  if (!cache) {
    cache = new Map();
    clipBuffers.set(ctx, cache);
  }
  const existing = cache.get(url);
  if (existing) return existing;
  const pending = fetch(url).then(async response => {
    if (!response.ok) throw new Error('missing clip');
    const bytes = await response.arrayBuffer();
    // decodeAudioData detaches the buffer it is given.
    return ctx.decodeAudioData(bytes.slice(0));
  }).catch(error => {
    cache.delete(url);
    throw error;
  });
  cache.set(url, pending);
  return pending;
}

function whenRunning(ctx, token) {
  if (!ctx || ctx.state === 'closed' || token !== speechToken) return Promise.resolve(false);
  // iOS can report running and still be silent until resume() is called again.
  let resumePromise;
  try { resumePromise = ctx.resume(); } catch (error) { resumePromise = Promise.reject(error); }
  if (resumePromise && typeof resumePromise.catch === 'function') resumePromise.catch(() => {});
  if (ctx.state === 'running') return Promise.resolve(true);
  return new Promise(resolve => {
    let settled = false;
    const finish = ok => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      ctx.removeEventListener?.('statechange', onState);
      resolve(Boolean(ok && token === speechToken && ctx.state === 'running'));
    };
    const onState = () => {
      if (token !== speechToken || ctx.state === 'closed') finish(false);
      else if (ctx.state === 'running') finish(true);
    };
    ctx.addEventListener?.('statechange', onState);
    const timer = setTimeout(() => finish(ctx.state === 'running'), RESUME_WAIT_MS);
    Promise.resolve(resumePromise).then(() => {
      if (ctx.state === 'running') finish(true);
    }, () => {
      if (ctx.state === 'running') finish(true);
    });
  });
}

function startBuffer(ctx, buffer, token) {
  return new Promise(resolve => {
    if (!buffer || token !== speechToken || ctx.state !== 'running') {
      resolve(false);
      return;
    }
    let source;
    try {
      source = ctx.createBufferSource();
      source.buffer = buffer;
      // Straight to the speaker. Loudness is already in the samples, so a gain node cannot boost the mix.
      source.connect(ctx.destination);
    } catch {
      resolve(false);
      return;
    }
    activeSource = source;
    let settled = false;
    let cut = false;
    let completed = false;
    let downSince = 0;
    let suspendedMs = 0;
    const startedMs = Date.now();
    const startedAt = ctx.currentTime || 0;
    const duration = buffer.duration || 0;
    const finish = ok => {
      if (settled) return;
      settled = true;
      clearInterval(watch);
      ctx.removeEventListener?.('statechange', onState);
      if (activeSource === source) activeSource = null;
      resolve(ok);
    };
    const noteDown = () => {
      if (!downSince) downSince = Date.now();
    };
    const noteUp = () => {
      if (!downSince) return;
      suspendedMs += Date.now() - downSince;
      downSince = 0;
    };
    const played = () => bufferPlayed({
      cut,
      state: ctx.state,
      elapsedSec: (ctx.currentTime || 0) - startedAt,
      durationSec: duration,
      suspendedMs,
      nowMs: Date.now(),
      startedMs
    });
    const onState = () => {
      if (token !== speechToken || ctx.state === 'closed') {
        cut = true;
        try { source.stop(); } catch { /* already stopped */ }
        finish(false);
        return;
      }
      // Leave the source running through a flicker. resume() brings the route back
      // without a new tap. A held interruption fails the clip so the line can be said again.
      if (ctx.state === 'interrupted' || ctx.state === 'suspended') {
        noteDown();
        try {
          const pending = ctx.resume();
          if (pending && typeof pending.catch === 'function') pending.catch(() => {});
        } catch { /* already resuming */ }
        return;
      }
      noteUp();
    };
    source.onended = () => {
      if (completed) {
        finish(true);
        return;
      }
      // Ended while the route was still down: the sheet or the route change stopped it.
      const down = ctx.state === 'interrupted' || ctx.state === 'suspended' || ctx.state === 'closed';
      if (down || cut || token !== speechToken) {
        cut = true;
        finish(false);
        return;
      }
      finish(true);
    };
    ctx.addEventListener?.('statechange', onState);
    // onended often never fires once a live microphone shares this context, which
    // used to leave the coach "speaking" forever and throw her take away.
    const watch = setInterval(() => {
      if (settled) return;
      if (token !== speechToken || ctx.state === 'closed') {
        cut = true;
        try { source.stop(); } catch { /* already stopped */ }
        finish(false);
        return;
      }
      if (ctx.state === 'interrupted' || ctx.state === 'suspended') {
        noteDown();
        if (downSince && interruptionHeld(Date.now() - downSince)) {
          cut = true;
          try { source.stop(); } catch { /* already stopped */ }
          finish(false);
        }
        return;
      }
      noteUp();
      if (played()) {
        completed = true;
        try { source.stop(); } catch { /* already stopped, or it never fires onended */ }
        finish(true);
      }
    }, 40);
    watch.unref?.();
    try { source.start(); } catch { finish(false); }
  });
}

// 'played' reached the speaker. 'cut' started or was blocked by the route, so the
// line can be said again from the clip. 'missing' has no file and may use device speech.
async function playClip(url, token, breath = false) {
  if (!url) return 'missing';
  const ctx = ensureContext();
  let buffer;
  try { buffer = await bufferFor(ctx, url); } catch { return 'missing'; }
  if (token !== speechToken) return 'cut';
  if (!(await whenRunning(ctx, token))) return 'cut';
  if (token !== speechToken) return 'cut';
  const gain = clipPlaybackGain(url);
  noteClipContour(url, buffer);
  if (breath) {
    try { buffer = prependBreath(ctx, buffer, { phraseGain: gain }); }
    catch { /* the phrase still plays */ }
  } else {
    try { buffer = scaleBuffer(ctx, buffer, gain); }
    catch { /* play the clip at its baked level */ }
  }
  return await startBuffer(ctx, buffer, token) ? 'played' : 'cut';
}

async function playDecoded(bytes, token, breath = false) {
  const ctx = ensureContext();
  if (!(await whenRunning(ctx, token)) || token !== speechToken) return false;
  let buffer;
  try {
    const copy = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
    buffer = await ctx.decodeAudioData(copy);
  } catch { return false; }
  if (token !== speechToken) return false;
  try { buffer = scaleBuffer(ctx, buffer, gainForBuffer(buffer)); }
  catch { /* play the cloud clip as decoded */ }
  // The inhale sits on the already leveled buffer, so the line stays at -23 LUFS.
  if (breath) {
    try { buffer = prependBreath(ctx, buffer, { phraseGain: 1 }); }
    catch { /* the leveled line still plays */ }
  }
  return startBuffer(ctx, buffer, token);
}

// Device speech, used only for a line without a clip when cloud speech is unavailable.
function speakDevice(text) {
  if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') return Promise.resolve(false);
  return new Promise(resolve => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    utterance.volume = DEVICE_SPEECH_VOLUME;
    let settled = false;
    // iOS sometimes never fires end. Without a limit the coach would stop listening for good.
    const limit = setTimeout(() => finish(true), 3000 + text.split(/\s+/).length * 600);
    function finish(ok) {
      if (settled) return;
      settled = true;
      clearTimeout(limit);
      resolve(ok);
    }
    utterance.onend = () => finish(true);
    utterance.onerror = () => finish(false);
    window.speechSynthesis.speak(utterance);
  });
}

// A silent utterance inside the tap lets later device speech play on iOS.
function primeDeviceSpeech() {
  if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') return;
  const utterance = new SpeechSynthesisUtterance(' ');
  utterance.volume = 0;
  window.speechSynthesis.speak(utterance);
}

function stopSpeech() {
  speechToken += 1;
  try { activeSource?.stop(); } catch { /* already stopped */ }
  activeSource = null;
  window.speechSynthesis?.cancel();
}

async function playPart(part, token, bank, breath = false, coach = false, coachStandIn = true) {
  if (part.clip) {
    const result = await playClip(clipIn(bank, part.clip), token, breath);
    if (result === 'played') return true;
    // A route cut is not a missing clip. Device speech would hide the replay.
    if (result !== 'missing') return false;
    if (coach) return coachStandIn ? playAuroraStandIn(token) : false;
    return token === speechToken && speakDevice(part.clip.replace(/^~/, ''));
  }
  // Coach audio stays on Aurora. A missing line plays a baked Aurora clip, never device speech.
  if (coach) return coachStandIn ? playAuroraStandIn(token) : false;
  const bytes = await cloudSpeech(part.text);
  if (token !== speechToken) return false;
  if (bytes && await playDecoded(bytes.body, token, breath)) return true;
  if (token !== speechToken) return false;
  return speakDevice(part.text);
}

const AURORA_CUE_FALLBACKS = ['Again.', 'Listen.', 'Try it again with me.'];

async function playAuroraStandIn(token) {
  if (token !== speechToken || audioReleased) return false;
  const phrase = session?.prompt?.() || '';
  const urls = [];
  const phraseUrl = phrase ? clipIn(VOICE_CLIPS, phrase) : '';
  if (phraseUrl) urls.push(phraseUrl);
  for (const line of AURORA_CUE_FALLBACKS) {
    const url = clipIn(VOICE_CLIPS, line);
    if (url && !urls.includes(url)) urls.push(url);
  }
  for (const url of urls) {
    if (token !== speechToken) return false;
    const result = await playClip(url, token, false);
    if (result === 'played') return true;
  }
  return false;
}

async function runPlan(plan, token, bank, breath = false, coach = false, coachStandIn = true) {
  let ok = true;
  let lead = breath;
  for (const part of plan) {
    if (token !== speechToken) return false;
    ok = (await playPart(part, token, bank, lead, coach, coachStandIn)) && ok;
    lead = false;
  }
  return ok && token === speechToken;
}

/**
 * Speaks a line, interrupting whatever is playing. Turn detection stays off while it
 * plays and for a short tail, so the coach does not hear itself. The AudioContext
 * was unlocked on the Start tap, so a clip can still start after the mic sheet.
 * Resolves true when the whole line played.
 */
function breathCueEnabled() {
  try { return readBreathCue(globalThis.localStorage); }
  catch { return true; }
}

function wantsBreath(text) {
  return shouldCueBreath(text, session?.prompt?.() || '', breathCueEnabled());
}

function speak(text) {
  const options = arguments[1] || {};
  if (audioReleased || !text) return Promise.resolve(true);
  stopSpeech();
  const token = speechToken;
  speaking = true;
  // Mute the mic before any sample, including the inhale in front of a phrase.
  detector?.setSpeaking(true);
  const bank = options.coach ? VOICE_CLIPS : clipBank();
  return finishSpeech(text, token, bank, options);
}

async function playBreathOnly(token) {
  const ctx = ensureContext();
  if (!(await whenRunning(ctx, token)) || token !== speechToken) return false;
  const rate = ctx.sampleRate || 48000;
  const breathFrames = Math.max(1, Math.round(rate * BREATH_SECONDS));
  const gapFrames = Math.max(0, Math.round(rate * BREATH_GAP_SECONDS));
  let buffer;
  try {
    buffer = ctx.createBuffer(1, breathFrames + gapFrames, rate);
    const out = buffer.getChannelData(0);
    const breath = breathSamples(breathFrames, rate);
    for (let i = 0; i < breath.length && i < out.length; i++) out[i] = breath[i] * DEVICE_SPEECH_VOLUME;
  } catch { return false; }
  return startBuffer(ctx, buffer, token);
}

async function finishSpeech(text, token, bank, options = {}) {
  const breath = wantsBreath(text);
  const coach = Boolean(options.coach);
  const coachStandIn = options.standIn !== false;
  try {
    const has = speechHasClip(text, key => Boolean(clipIn(bank, key)));
    const plan = () => planSpeech(text, has);
    let ok = await runPlan(plan(), token, bank, breath, coach, coachStandIn);
    // The sheet can stop a source that had already started. Say the whole line once it can run.
    if (!ok && token === speechToken && !hiddenByPage && audioContext && audioContext.state !== 'closed') {
      try { activeSource?.stop(); } catch { /* already stopped */ }
      if (activeSource) activeSource = null;
      window.speechSynthesis?.cancel();
      if (audioContext.state !== 'running') await whenRunning(audioContext, token);
      if (token === speechToken && audioContext.state === 'running') ok = await runPlan(plan(), token, bank, breath, coach, coachStandIn);
    }
    await new Promise(resolve => setTimeout(resolve, SPEECH_TAIL_MS));
    return Boolean(ok && token === speechToken);
  } finally {
    if (token === speechToken) {
      speaking = false;
      if (!judging) detector?.setSpeaking(false);
      if (audioContext && audioContext.state === 'suspended' && !hiddenByPage && !userPaused) audioContext.resume().catch(() => {});
    }
  }
}

async function say(text, options = {}) {
  if (!text) return;
  show(text, options.coach ? '' : (session?.prompt() || ''));
  await speak(text, options);
}

let lastCoachClip = null;

function publishClipContour(clip = lastCoachClip) {
  try {
    if (!pitchLane?.isEnabled() || !clip?.samples) return;
    const known = cachedContour(clip.url);
    if (known) {
      pitchLane.setTarget(known);
      return;
    }
    const contour = extractContours(clip.samples, clip.sampleRate || SAMPLE_RATE);
    cacheContour(clip.url, contour);
    pitchLane.setTarget(contour);
  } catch { /* a contour miss must not stop playback */ }
}

function noteClipContour(url, buffer) {
  try {
    if (!url || !buffer?.getChannelData) return;
    const copy = new Float32Array(buffer.length);
    copy.set(buffer.getChannelData(0));
    lastCoachClip = { url, samples: copy, sampleRate: buffer.sampleRate || SAMPLE_RATE };
    if (!pitchLane?.isEnabled()) return;
    publishClipContour(lastCoachClip);
  } catch { /* keep the clip playing */ }
}

function ensurePitchLane() {
  if (!pitchLane) pitchLane = createPitchLane(el('coachPitchLane'));
  const on = readPitchLane(globalThis.localStorage);
  pitchLane.setEnabled(on);
  if (on) publishClipContour();
  const button = el('coachFocus');
  if (button) button.setAttribute('aria-pressed', on ? 'true' : 'false');
  return pitchLane;
}

function fetchWithTimeout(url, options, ms = 2500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(url, { ...options, signal: controller.signal }).finally(() => clearTimeout(timer));
}

async function cloudSpeech(text) {
  try {
    const response = await fetchWithTimeout('/api/drive/turn', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ audioBase64: '', say: text })
    });
    if (!response.ok) return null;
    const result = await response.json();
    if (!result.speech?.audioBase64) return null;
    const binary = atob(result.speech.audioBase64);
    const body = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) body[i] = binary.charCodeAt(i);
    return { body, mime: result.speech.mime };
  } catch { return null; }
}

function wavBase64(samples, sampleRate) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const write = (offset, text) => { for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i)); };
  write(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  write(8, 'WAVE');
  write(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  write(36, 'data');
  view.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
  }
  let binary = '';
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

async function cloudTurn(samples, sampleRate) {
  try {
    const response = await fetchWithTimeout('/api/drive/turn', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      // The reply's speech is never played, so do not ask the Worker to synthesize it.
      body: JSON.stringify({
      audioBase64: wavBase64(samples, sampleRate),
      say: ''
    })
    }, TURN_TIMEOUT_MS);
    if (!response.ok) return null;
    return response.json();
  } catch { return null; }
}

function checkpoint() {
  const entry = session?.logEntry();
  if (!entry) return;
  if (navigator.onLine) {
    const flushed = session.flushSaves(true);
    savedDeps.save(entry);
    for (const queued of flushed.sent) if (queued.id !== entry.id) savedDeps.save(queued);
  } else session.queueSave(entry);
}

// Writes the log, including the wrap-up, before any awaited speech. localStorage
// is updated inside save, so a Done tap or a Safari background cannot drop it.
function publishEntry(entry) {
  if (!entry || !savedDeps?.save) return;
  savedDeps.save(entry);
}

function bindVisibility() {
  if (visibilityHandler) return;
  visibilityHandler = () => { onVisibility().catch(() => {}); };
  document.addEventListener('visibilitychange', visibilityHandler);
}

function unbindVisibility() {
  if (!visibilityHandler) return;
  document.removeEventListener('visibilitychange', visibilityHandler);
  visibilityHandler = null;
}

function showWrapUp(summary) {
  const achieved = summary?.achieved || 0;
  const attempted = summary?.attempted || 0;
  const questions = session?.status?.().mode === 'conversation';
  show(
    attempted
      ? `${achieved} of ${attempted} ${questions ? 'questions on target' : 'phrases achieved'}`
      : (questions ? 'No questions yet' : 'No phrases yet'),
    questions
      ? 'On target means the answer had no coaching note and was not too noisy. Attempted means you answered.'
      : 'Achieved means the phrase passed: a take with no coaching note, and not too noisy to judge. Attempted means you spoke that phrase at least once.'
  );
  const problems = el('coachProblems');
  if (problems) {
    const rows = summary?.problems || [];
    problems.hidden = false;
    const notes = summary?.notes || [];
    const lines = [rows.length ? 'Words that were hard' : 'No word was flagged as hard.'];
    for (const row of rows) lines.push(`${row.word} — ${row.phonetics}${row.count > 1 ? ` · ${row.count} tries` : ''}`);
    if (notes.length) {
      lines.push('');
      lines.push('Measured on the takes');
      for (const note of notes) lines.push(`${note.phrase}: ${note.detail}${note.delta ? ` (${note.delta})` : ''}`);
    }
    problems.textContent = lines.join('\n');
  }
  const progress = el('coachProgress');
  if (progress) progress.textContent = '';
  const commands = el('coachCommands');
  if (commands) commands.hidden = true;
  const switchButton = el('coachVoiceSwitch');
  if (switchButton) switchButton.hidden = true;
  const done = el('coachDone');
  if (done) done.hidden = true;
  const guide = el('coachGuide');
  if (guide) guide.hidden = true;
  const end = el('coachEnd');
  if (end) {
    end.hidden = false;
    end.textContent = 'Done';
  }
}

async function finishSession(entry) {
  if (practiceOver) return;
  practiceOver = true;
  session?.markEnded?.();
  const summary = session?.wrapUp?.() || { achieved: 0, attempted: 0, problems: [] };
  publishEntry(entry || session?.finalEntry?.());
  showWrapUp(summary);
  showAwake('off');
  await releaseLiveAudio();
}

async function releaseLiveAudio() {
  if (audioReleased) return;
  audioReleased = true;
  pitchLane?.stop();
  micGeneration += 1;
  clearRoutePause();
  const tracks = stream?.getTracks?.() ? [...stream.getTracks()] : [];
  const ctx = audioContext;
  const nodes = [processor, sourceNode, silentGain].filter(Boolean);
  const sources = [activeSource, captureClock].filter(Boolean);
  const audios = typeof document !== 'undefined' && document.querySelectorAll ? [...document.querySelectorAll('audio')] : [];
  const video = el('coachStayAwake');
  try { await ensureStayAwake().stop(); } catch { /* the screen lock is already gone */ }
  if (deviceChangeHandler && navigator.mediaDevices?.removeEventListener) {
    navigator.mediaDevices.removeEventListener('devicechange', deviceChangeHandler);
  }
  deviceChangeHandler = null;
  unbindVisibility();
  stream = null;
  processor = null;
  sourceNode = null;
  silentGain = null;
  activeSource = null;
  captureClock = null;
  audioContext = null;
  contextBound = false;
  workletReady = null;
  await releaseDriveAudio({
    tracks,
    contexts: ctx ? [ctx] : [],
    nodes,
    sources,
    audios,
    videos: video ? [video] : [],
    speechSynthesis: globalThis.speechSynthesis || null,
    mediaSession: globalThis.navigator?.mediaSession || null,
    audioSession: globalThis.navigator?.audioSession || null
  });
}

export async function speakWordSlice(word, slice) {
  const phrase = session?.prompt?.() || '';
  const url = clipIn(VOICE_CLIPS, phrase);
  if (!url || !slice || audioReleased) return false;
  let token = 0;
  try {
    const ctx = ensureContext();
    if (!ctx) return false;
    stopSpeech();
    token = speechToken;
    speaking = true;
    detector?.setSpeaking(true);
    if (!(await whenRunning(ctx, token))) return false;
    const decoded = await bufferFor(ctx, url);
    if (token !== speechToken) return false;
    const rate = decoded.sampleRate || ctx.sampleRate;
    const start = Math.max(0, Math.floor(slice.start * rate));
    const end = Math.min(decoded.length, Math.ceil(slice.end * rate));
    if (!(end > start)) return false;
    const cut = ctx.createBuffer(decoded.numberOfChannels || 1, end - start, rate);
    for (let channel = 0; channel < (decoded.numberOfChannels || 1); channel += 1) {
      cut.copyToChannel(decoded.getChannelData(channel).subarray(start, end), channel);
    }
    if (ctx.state !== 'running') return false;
    return Boolean(await startBuffer(ctx, cut, token));
  } catch {
    return false;
  } finally {
    if (token && token === speechToken) {
      speaking = false;
      if (!judging) detector?.setSpeaking(false);
    }
  }
}

export async function playCoachText(text, options = {}) {
  return speak(text, { ...options, coach: true });
}

async function endPractice() {
  if (practiceOver) {
    publishEntry(session?.finalEntry?.());
    const overlay = el('coachOverlay');
    if (overlay) overlay.hidden = true;
    return;
  }
  if (!session || session.status().stopped) return;
  const result = session.command('stop', clock ? clock() : Date.now());
  publishEntry(result.entry);
  if (result.say) await say(result.say);
  await finishSession(result.entry);
}

function spokenLine(turn, local, voice = COACH_VOICE) {
  if (turn?.tooNoisy || turn?.reason === 'noise') return local?.feedback?.text || readTurn(turn, voice).text || '';
  if (local?.feedback?.spoken && local.feedback.text) return local.feedback.text;
  if (typeof turn?.lineCue === 'string' && turn.lineCue) return turn.lineCue;
  const take = readTurn(turn, voice);
  if (take.text) return take.text;
  return '';
}

/**
 * A word-level line keeps its issue. A phrase cue from the session reader
 * (breath, fry, a falling end) is coaching, so it is not a pass.
 */
export function applyCoachLine(feedback, localText) {
  const wordLine = Boolean(feedback?.spoken && feedback?.text);
  const text = localText || '';
  const phraseCue = !wordLine && Boolean(text);
  return {
    ...(feedback || {}),
    text: text || feedback?.text || '',
    spoken: Boolean(text) || Boolean(feedback?.spoken),
    issue: phraseCue ? 'cue' : feedback?.issue
  };
}

export function reviewLiveTurn(turn, coachSession, { goal, at = Date.now(), prompt, voice = COACH_VOICE } = {}) {
  const linePrompt = prompt || coachSession.prompt();
  const local = classifyUtterance({
    analysis: turn,
    prompt: linePrompt,
    goal,
    cursor: coachSession.status().cursor,
    voice
  });
  const text = spokenLine(turn, local, voice);
  // A blip or a one-beat tone is too short to judge. Say nothing and do not log it.
  if (!turn.tooNoisy && turn.hopVoicedMs < 200) return { ignored: true, events: [] };
  if (local.feedback) local.feedback = { ...local.feedback, text, spoken: Boolean(text) };
  return coachSession.noteAnalysis(local, { transcript: linePrompt, at });
}

async function onTurn(turn) {
  if (!session || speaking || judging || hiddenByPage || (session.status().paused && !userPaused)) return;
  judging = true;
  detector?.setSpeaking(true);
  try {
    await judgeTurn(turn);
  } finally {
    judging = false;
    if (!speaking) detector?.setSpeaking(false);
  }
}

/**
 * Decides what to say once the transcript is in. A command does the command and
 * returns only its short reply, so phrase feedback is not spoken for it.
 * An empty transcript means transcription failed or timed out: the take is coached
 * from the audio, and no command is guessed.
 */
export function planCoachTurn({
  session: coachSession,
  turn,
  heard = '',
  ear = null,
  goal = {},
  at = Date.now(),
  statusHeld: noisyStatusHeld = false,
  voice = COACH_VOICE,
  lastPraise = '',
  lastLine = ''
}) {
  const prompt = coachSession.prompt();
  const mode = coachSession.status().mode;
  const conversing = mode === 'conversation';
  const drillNow = conversing ? null : coachSession.wordDrillStatus?.();
  const said = String(heard || '').trim();
  const guardPrompt = drillNow?.word || prompt;
  const requested = matchVoiceRequest(heard, { prompt: guardPrompt, voice });
  if (requested) {
    const replay = drillNow?.word || prompt;
    return {
      type: 'voice',
      voice: requested,
      confirm: replay ? 'The coach is listening again.' : '',
      feedbackText: '',
      extra: [],
      follow: '',
      say: openingLine(replay, { resumed: true, voice: requested, switched: requested === COACH_VOICE }),
      heardLine: 'Heard you.',
      statusHeld: noisyStatusHeld,
      checkpoint: false,
      showLine: replay || 'Free talk whenever you are ready.',
      showSub: ''
    };
  }
  const command = matchCommand(heard, { paused: coachSession.status().paused, prompt: guardPrompt });
  if (command) {
    const result = coachSession.command(command, at);
    return {
      type: 'command',
      command,
      result,
      feedbackText: '',
      extra: [],
      follow: '',
      say: result.say || '',
      wordOnly: Boolean(result.wordOnly),
      coachVoice: commandUsesCoachVoice(result),
      heardLine: 'Heard you.',
      statusHeld: noisyStatusHeld,
      checkpoint: false,
      showLine: result.wordOnly ? (result.say || '') : '',
      showSub: result.wordOnly ? `Word practice: ${result.say}` : ''
    };
  }
  if (drillNow) {
    const wordTake = classifyUtterance({
      analysis: turn,
      prompt: drillNow.word,
      transcript: said,
      goal,
      ear,
      cursor: coachSession.status().cursor,
      voice,
      lastLine
    });
    const grade = gradeWordTake({ words: wordTake.words, transcript: said, expected: drillNow.word });
    const step = coachSession.noteWord({ passed: grade.passed });
    const resume = Boolean(step?.resume);
    const nextWord = resume ? '' : (step?.word || drillNow.word);
    const model = resume ? prompt : nextWord;
    return {
      type: 'word',
      resumePhrase: resume,
      model,
      praise: '',
      passNote: '',
      feedbackText: '',
      cue: resume ? 'Again.' : '',
      extra: [],
      follow: model,
      slice: resume ? null : clipSliceForWord(turn?.wordTimings, nextWord),
      finished: false,
      say: '',
      heardLine: grade.passed ? 'Heard you. That word matched.' : 'Heard you.',
      statusHeld: false,
      checkpoint: false,
      showLine: model,
      showSub: resume ? 'Again.' : `Word practice: ${nextWord}`,
      noted: null
    };
  }
  const timings = conversing && !said
    ? conversationTimings(turn?.frames || [])
    : (Array.isArray(turn?.timings) ? turn.timings : null);
  const gradePrompt = conversing ? (said || (timings || []).map(word => word.text).join(' ')) : prompt;
  const gradeTranscript = conversing ? said : heard;
  const judged = classifyUtterance({
    analysis: turn,
    prompt: gradePrompt,
    transcript: gradeTranscript,
    timings,
    goal,
    ear,
    previousWords: coachSession.priorWords?.() || [],
    cursor: coachSession.status().cursor,
    voice,
    lastLine
  });
  const localText = spokenLine(turn, judged, voice);
  if (judged.feedback) judged.feedback = applyCoachLine(judged.feedback, localText);
  const noted = coachSession.noteAnalysis(judged, { transcript: conversing ? said : (heard || prompt), at });
  if (noted.ignored) {
    const afterIgnored = coachSession.status();
    // Done talking flushes into this same plan. A counted noisy retry still speaks,
    // and leaves the question once the cap is used. A pause ignore has no counted
    // flag and stays silent, the same as a paused phrase.
    if (conversing && noted.counted) {
      const attempts = noted.attempts ?? afterIgnored.lineAttempts;
      const moveOn = attempts >= CONVERSATION_NOISY_CAP;
      const nextQuestion = moveOn ? coachSession.advance() : coachSession.prompt();
      return {
        type: 'practice',
        praise: '',
        passNote: '',
        feedbackText: CONVERSATION_NOISY_LINE,
        extra: [],
        follow: nextQuestion,
        finished: false,
        say: '',
        heardLine: 'Heard you, but it was too noisy to judge.',
        statusHeld: true,
        checkpoint: false,
        showLine: nextQuestion,
        showSub: CONVERSATION_NOISY_LINE,
        noted
      };
    }
    const leaveNoisy = noted.counted && shouldLeavePhrase({
      ignored: false,
      passed: false,
      attempts: noted.attempts ?? afterIgnored.lineAttempts,
      mode: afterIgnored.mode
    });
    if (!leaveNoisy) {
      return {
        type: 'ignored',
        feedbackText: '',
        extra: [],
        follow: '',
        say: '',
        heardLine: 'Heard you.',
        statusHeld: noisyStatusHeld,
        checkpoint: false,
        showLine: '',
        showSub: '',
        noted
      };
    }
    const nextLine = coachSession.advance();
    const bankDone = Boolean(!nextLine && coachSession.status().exhausted);
    return {
      type: 'practice',
      feedbackText: '',
      extra: [],
      follow: nextLine || '',
      finished: bankDone,
      say: '',
      heardLine: 'Heard you, but it was too noisy to judge.',
      statusHeld: true,
      checkpoint: false,
      showLine: nextLine || 'Free talk whenever you are ready.',
      showSub: '',
      noted
    };
  }
  const statusRepeat = /\btoo noisy\b/i.test(localText) && noisyStatusHeld;
  const feedbackText = localText && !statusRepeat ? localText : '';
  const extra = [];
  for (const event of noted.events) {
    if (event.text && event.text !== localText) extra.push(event.text);
  }
  const improved = judged.feedback?.issue === 'held' && Boolean(judged.feedback?.text);
  const coached = Boolean(judged.feedback?.spoken) && !improved;
  const tooNoisy = Boolean(judged.tooNoisy || turn.tooNoisy);
  const passed = !coached && !tooNoisy;
  if (conversing) {
    const moveOn = !tooNoisy || coachSession.status().lineAttempts >= CONVERSATION_NOISY_CAP;
    const nextQuestion = moveOn ? coachSession.advance() : coachSession.prompt();
    const praise = !tooNoisy && passed ? praiseLine(coachSession.status().cursor, lastPraise) : '';
    const note = !tooNoisy && passed ? passNote({ words: judged.words || [], goal, voice }) : '';
    const reply = tooNoisy ? CONVERSATION_NOISY_LINE : feedbackText;
    return {
      type: 'practice',
      praise,
      passNote: note,
      feedbackText: reply,
      extra: tooNoisy ? [] : extra,
      follow: nextQuestion,
      finished: false,
      say: '',
      heardLine: tooNoisy ? 'Heard you, but it was too noisy to judge.' : coached ? 'Heard you. One thing to adjust.' : 'Heard you. That matched.',
      statusHeld: tooNoisy || /\btoo noisy\b/i.test(judged.feedback?.text || ''),
      checkpoint: noted.events.some(event => event.type === 'feedback'),
      showLine: nextQuestion,
      showSub: reply || [praise, note].filter(Boolean).join(' '),
      noted
    };
  }
  const after = coachSession.status();
  const targets = !conversing && !passed && !tooNoisy && after.mode === 'lines' && after.lineAttempts < MAX_PHRASE_ATTEMPTS
    ? localizedDrillWords(judged.words || [])
    : [];
  if (targets.length && coachSession.beginWordDrill?.(targets)) {
    const word = targets[0];
    return {
      type: 'word',
      resumePhrase: false,
      model: word,
      praise: '',
      passNote: '',
      feedbackText,
      cue: '',
      extra: [],
      follow: word,
      slice: clipSliceForWord(turn?.wordTimings, word),
      finished: false,
      say: '',
      heardLine: 'Heard you. One word to practice.',
      statusHeld: false,
      checkpoint: noted.events.some(event => event.type === 'feedback'),
      showLine: word,
      showSub: `Word practice: ${word}`,
      noted
    };
  }
  const moveOn = !noted.ignored && shouldLeavePhrase({
    ignored: false,
    passed,
    attempts: after.lineAttempts,
    mode: after.mode
  });
  const next = moveOn ? coachSession.advance() : '';
  const finished = Boolean(moveOn && !next && coachSession.status().exhausted);
  const follow = moveOn
    ? (next ? followUpLine({ prompt: next, coached: false, tooNoisy: false, next, voice }) : '')
    : followUpLine({ prompt: coachSession.prompt(), coached, tooNoisy, next: '', voice });
  const praise = improved ? judged.feedback.text : (passed ? praiseLine(after.cursor, lastPraise) : '');
  const note = passed && !improved ? passNote({ words: judged.words || [], goal, voice }) : '';
  return {
    type: 'practice',
    praise,
    passNote: note,
    feedbackText: improved ? '' : feedbackText,
    extra: improved ? [] : extra,
    follow,
    finished,
    say: '',
    heardLine: coached ? 'Heard you. One thing to adjust.' : tooNoisy ? 'Heard you, but it was too noisy to judge.' : 'Heard you. That matched.',
    statusHeld: /\btoo noisy\b/i.test(judged.feedback?.text || ''),
    checkpoint: noted.events.some(event => event.type === 'feedback'),
    showLine: coachSession.prompt() || 'Free talk whenever you are ready.',
    showSub: (improved ? '' : feedbackText) || [praise, note].filter(Boolean).join(' '),
    noted
  };
}

async function judgeTurn(turn) {
  const prompt = session.prompt();
  showHeard('Heard you.');
  // Wait for the transcript before any phrase line. Otherwise "next phrase" is
  // coached out loud, and the command reply only starts after that finishes.
  const cloud = await cloudTurn(turn.samples, turn.sampleRate);
  if (!session || hiddenByPage || session.status().stopped) return;
  const plan = planCoachTurn({
    session,
    turn,
    heard: cloud?.transcript || '',
    ear: cloud?.ear ? parseEar(cloud.ear) : null,
    goal: savedDeps.getGoal(),
    at: clock ? clock() : Date.now(),
    statusHeld,
    voice: driveVoiceId,
    lastPraise: lastPraiseLine,
    lastLine: lastCoachLine
  });
  if (plan.type === 'voice') {
    selectDriveVoice(plan.voice, { announce: false });
    const line = plan.showLine || session.prompt() || 'Free talk whenever you are ready.';
    show(line, plan.confirm || '');
    if (plan.confirm) await speak(plan.confirm, { coach: true });
    if (plan.say) await speak(plan.say);
    return;
  }
  if (plan.type === 'command') {
    const result = plan.result;
    if (result.type === 'pause') userPaused = true;
    if (result.type === 'resume') {
      userPaused = false;
      try { await listen(); } catch { /* the resume button stays available */ }
    }
    if (result.type === 'stop' || result.finished) publishEntry(result.entry);
    if (result.wordOnly && result.say) {
      show(result.say, `Word practice: ${result.say}`);
      await speak(result.say, { coach: true });
    } else if (result.say && commandUsesCoachVoice(result)) await say(result.say, { coach: true });
    else if (result.say) await say(result.say);
    if (result.type === 'stop' || result.finished) await finishSession(result.entry);
    else if (result.entry) savedDeps.save(result.entry);
    return;
  }
  if (plan.type === 'word') {
    const card = [plan.showSub, plan.feedbackText].filter(Boolean).join(' ');
    show(plan.showLine, card);
    showHeard(plan.heardLine || '');
    if (plan.resumePhrase) {
      if (plan.cue) await speak(plan.cue, { coach: true });
      if (plan.model && plan.model !== plan.cue) await speak(plan.model);
    } else if (plan.model) {
      if (plan.feedbackText) await speak(plan.feedbackText, { coach: true, standIn: false });
      await speak(plan.model, { coach: true });
    }
    if (plan.checkpoint) checkpoint();
    return;
  }
  if (plan.type === 'ignored') return;
  statusHeld = plan.statusHeld;
  lastFeedback = plan.showSub || '';
  if (plan.praise) {
    lastPraiseLine = plan.praise;
    await say(plan.passNote ? `${plan.praise} ${plan.passNote}` : plan.praise, { coach: true });
  }
  if (plan.feedbackText) {
    lastCoachLine = plan.feedbackText;
    show(plan.feedbackText, prompt || '');
    await speak(plan.feedbackText, { coach: true });
  }
  for (const line of plan.extra) {
    if (!session || session.status().stopped || hiddenByPage) return;
    await say(line, { coach: true });
  }
  if (plan.checkpoint) checkpoint();
  showHeard(plan.heardLine);
  if (!plan.finished) show(plan.showLine, lastFeedback);
  if (plan.cue && session && !session.status().stopped && !hiddenByPage) await speak(plan.cue, { coach: true });
  if (plan.slice && plan.follow && session && !session.status().stopped && !hiddenByPage) {
    const played = await speakWordSlice(plan.follow, plan.slice);
    if (!played) await speak(plan.follow, { coach: true });
  } else if (plan.follow && session && !session.status().stopped && !hiddenByPage) await say(plan.follow);
  if (plan.finished && session && !hiddenByPage) {
    session.markEnded();
    const entry = session.finalEntry(clock ? clock() : Date.now());
    publishEntry(entry);
    await say('Stopping. I saved this drive.', { coach: true });
    await finishSession(entry);
  }
}

function pushCaptured(input, ctx) {
  lastFrameAt = Date.now();
  if (session && detector) detector.setExpectation(voicedExpectation());
  const copy = new Float32Array(input.length);
  copy.set(input);
  const samples = ctx.sampleRate === SAMPLE_RATE ? copy : resampleLinear(copy, ctx.sampleRate, SAMPLE_RATE);
  detector?.push(samples);
  if (!speaking) pitchLane?.pushSamples(samples, SAMPLE_RATE);
  let sum = 0;
  for (let i = 0; i < copy.length; i++) sum += copy[i] * copy[i];
  showLevel(Math.sqrt(sum / (copy.length || 1)));
}

function mixBuffer(buffer) {
  const count = buffer?.numberOfChannels || (buffer?.getChannelData ? 1 : 0);
  const channels = [];
  for (let channel = 0; channel < count; channel++) channels.push(buffer.getChannelData(channel));
  return mixChannels(channels);
}

function attachScriptCapture(ctx, generation, { direct }) {
  let node = null;
  if (direct) {
    try { node = ctx.createScriptProcessor(2048, 2, 1); } catch { node = null; }
  }
  if (!node) node = ctx.createScriptProcessor(2048, 1, 1);
  processor = node;
  processor.onaudioprocess = event => {
    if (generation !== micGeneration) return;
    try {
    const mixed = mixBuffer(event.inputBuffer);
    if (mixed.length) pushCaptured(mixed, ctx);
    // One non-zero sample keeps Safari pulling the node. The mic itself stays out of the speaker.
    const outCount = event.outputBuffer?.numberOfChannels || 0;
    for (let channel = 0; channel < outCount; channel++) {
      const output = event.outputBuffer.getChannelData(channel);
      output.fill(0);
      if (output.length) output[0] = 1e-4;
    }
    } catch { /* the microphone callback keeps running */ }
  };
  // iOS runs this callback only into the destination, and only while some source
  // is still scheduled. The prompt is a one-shot, so a silent loop keeps the
  // processor alive after it. Safari keeps only the last node connected to a
  // ScriptProcessor, so connecting that loop after the mic replaces her voice
  // with silence. Sum them first. The processor then has one input, and that
  // input is still the microphone. The loop is not played and is not the clip
  // watchdog's source, so a flicker cannot stop it mid-take.
  if (direct) {
    const mix = ctx.createGain();
    mix.gain.value = 1;
    sourceNode.connect(mix);
    const clockSource = ensureCaptureClock(ctx);
    try { clockSource.disconnect(); } catch { /* not connected yet */ }
    clockSource.connect(mix);
    mix.connect(processor);
  } else {
    sourceNode.connect(processor);
  }
  processor.connect(direct ? ctx.destination : outputGain(ctx));
}

async function attachCapture(ctx, generation) {
  // Do not set channelCount on this node. Explicit mono is silence on iPhone Safari.
  sourceNode = ctx.createMediaStreamSource(stream);
  const ios = needsDirectScriptCapture(navigator.userAgent || '', navigator.platform || '', navigator.maxTouchPoints || 0);
  if (ios && ctx.createScriptProcessor) {
    attachScriptCapture(ctx, generation, { direct: true });
    return;
  }
  const keepAlive = outputGain(ctx);
  try { sourceNode.connect(keepAlive); } catch { /* already connected */ }
  if (ctx.audioWorklet?.addModule) {
    try {
      if (!workletReady) workletReady = ctx.audioWorklet.addModule('drive-capture-worklet.js');
      await workletReady;
      const node = new AudioWorkletNode(ctx, 'drive-capture', { numberOfInputs: 1, numberOfOutputs: 1 });
      processor = node;
      node.port.onmessage = event => {
        if (generation !== micGeneration) return;
        const channel = event.data;
        if (channel?.length) pushCaptured(channel, ctx);
      };
      sourceNode.connect(node);
      node.connect(keepAlive);
      return;
    } catch {
      workletReady = null;
    }
  }
  attachScriptCapture(ctx, generation, { direct: false });
}

async function listen(alreadyOpen) {
  if (audioReleased) {
    alreadyOpen?.getTracks?.().forEach(track => track.stop());
    return;
  }
  const ctx = await context();
  releaseGraph();
  const generation = micGeneration;
  stream = alreadyOpen || await navigator.mediaDevices.getUserMedia({ audio: RAW_MIC });
  if (generation !== micGeneration || hiddenByPage) {
    stream.getTracks().forEach(track => track.stop());
    stream = null;
    return;
  }
  micOpenedAt = Date.now();
  await attachCapture(ctx, generation);
  const track = stream.getAudioTracks()[0];
  track.addEventListener('ended', () => {
    if (generation !== micGeneration || hiddenByPage || !session || session.status().stopped) return;
    recover();
  });
  // iOS mutes the track during a call or Siri and unmutes it afterward. The capture graph survives that.
  track.addEventListener('unmute', () => {
    if (generation !== micGeneration || !audioContext) return;
    audioContext.resume().catch(() => {});
  });
}

function micLive() {
  const track = stream?.getAudioTracks?.()[0];
  return Boolean(track && track.readyState === 'live' && track.enabled);
}

async function framesFlowing(since, ms = FLOW_MS) {
  const until = Date.now() + ms;
  while (Date.now() < until) {
    if (lastFrameAt > since) return true;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  return lastFrameAt > since;
}

// Rebuild capture without asking the driver to tap. If iOS refuses a new microphone
// outside a gesture, fall back to the tap.
function recover() {
  if (audioReleased || recovering || !session || session.status().stopped || hiddenByPage || userPaused || fileTest) return recovering;
  recovering = (async () => {
    try {
      const since = Date.now();
      if (!micLive()) await listen();
      else await context();
      if (!(await framesFlowing(since))) {
        await listen();
        if (!(await framesFlowing(Date.now()))) throw new Error('No microphone frames');
      }
      if (session.status().paused) session.resumeAfterInterrupt();
      el('coachResume').hidden = true;
      show(session.prompt() || 'The coach is listening.', lastFeedback);
    } catch {
      session?.interrupt('mic-ended');
      el('coachResume').hidden = false;
      show('The microphone stopped.', 'Tap to continue.');
    } finally {
      recovering = null;
    }
  })();
  return recovering;
}

function presenceArgs() {
  return {
    stopped: !session || session.status().stopped,
    userPaused,
    interrupt: reason => session.interrupt(reason),
    resume: () => session.resumeAfterInterrupt(),
    stopMic: releaseGraph,
    suspendAudio,
    resumeAudio: async () => {
      if (audioContext && audioContext.state !== 'running') await audioContext.resume();
    },
    openMic: async () => {
      if (!fileTest) await listen();
    },
    stayAwake: ensureStayAwake()
  };
}

async function onVisibility() {
  if (!session || session.status().stopped || practiceOver) {
    if (document.visibilityState === 'hidden' && session?.status?.().stopped) publishEntry(session.finalEntry());
    return;
  }
  const visible = document.visibilityState === 'visible';
  hiddenByPage = !visible;
  try {
    const result = await applyVisibility({ visible, ...presenceArgs() });
    showAwake(result.mode);
    if (!visible) {
      show('The coach is paused.', 'Open Lilt to continue.');
      return;
    }
    if (result.heldPaused) {
      show('The coach is paused.', 'Say resume when you want to continue.');
      return;
    }
    el('coachResume').hidden = true;
    show(session.prompt() || 'The coach is listening.', lastFeedback);
  } catch {
    el('coachResume').hidden = false;
    show('The microphone stopped.', 'Tap to continue.');
  }
}

function loadDriveVoice() {
  try {
    driveVoiceId = readDriveVoice(globalThis.localStorage);
  } catch {
    driveVoiceId = COACH_VOICE;
  }
}

function paintDriveVoice() {
  const voice = DRIVE_VOICES[driveVoiceId] || DRIVE_VOICES[COACH_VOICE];
  const note = el('driveVoiceNote');
  if (note) note.textContent = voice.note;
  const kicker = el('coachKicker');
  if (kicker) kicker.textContent = voice.kicker;
  const switchButton = el('coachVoiceSwitch');
  if (switchButton) switchButton.textContent = voice.switchTo;
  const box = el('driveVoices');
  if (!box || typeof box.querySelectorAll !== 'function') return;
  for (const button of box.querySelectorAll('[data-drive-voice]')) {
    const on = button.dataset.driveVoice === driveVoiceId;
    button.setAttribute('aria-pressed', on ? 'true' : 'false');
    button.classList.toggle('active', on);
  }
}

function loadPracticeMode() {
  practiceMode = readPracticeMode(globalThis.localStorage);
}

function paintPracticeMode() {
  const conversing = practiceMode === 'conversation';
  const box = el('driveModes');
  if (box && typeof box.querySelectorAll === 'function') {
    for (const button of box.querySelectorAll('[data-drive-mode]')) {
      const on = button.dataset.driveMode === practiceMode;
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }
  const note = el('driveLengthNote');
  if (note) {
    note.textContent = conversing
      ? 'Conversation asks a short question, then listens for up to about thirty seconds. A two second pause ends the answer. It runs until you tap End practice.'
      : 'There is no 20, 30, or 40 minute session. Phrases run from easiest to hardest, three tries each, until you tap End practice or finish the bank.';
  }
  const startNote = el('driveStartNote');
  if (startNote) {
    startNote.textContent = conversing
      ? 'After you start, she asks a short question. Answer in your own words. A two second pause, or Done talking, ends the answer. End practice stops the session. The screen stays on until you end it. Switching apps pauses the coach until you come back.'
      : 'After you start, talk through the lines from easiest to hardest. Three tries, then the next phrase. Say next, repeat, pause, how am I doing, practice voice, main voice, or end practice. End practice stops the whole session. The screen stays on until you end it. Switching apps pauses the coach until you come back.';
  }
  const lines = el('driveLines');
  if (lines) lines.hidden = conversing;
  const voiceLabel = el('driveVoiceLabel');
  if (voiceLabel) voiceLabel.textContent = 'VOICE TO MATCH';
  const done = el('coachDone');
  if (done && (!session || session.status().stopped)) done.hidden = !conversing;
  paintDriveVoice();
}

function finishAnswer() {
  if (!session || session.status().mode !== 'conversation' || speaking || judging) return;
  detector?.flush();
}

function bindPracticeMode() {
  const box = el('driveModes');
  if (box && typeof box.querySelectorAll === 'function' && !box.dataset.bound) {
    for (const button of box.querySelectorAll('[data-drive-mode]')) {
      button.onclick = () => {
        if (session && !session.status().stopped) return;
        practiceMode = writePracticeMode(globalThis.localStorage, button.dataset.driveMode);
        paintPracticeMode();
      };
    }
    if (box.dataset) box.dataset.bound = '1';
  }
  const done = el('coachDone');
  if (done && !done.dataset?.bound) {
    done.onclick = () => finishAnswer();
    if (done.dataset) done.dataset.bound = '1';
  }
}

function bindDriveVoiceControls() {
  const box = el('driveVoices');
  if (box && typeof box.querySelectorAll === 'function' && !box.dataset.bound) {
    box.innerHTML = DRIVE_VOICE_ORDER.map(id => {
      const voice = DRIVE_VOICES[id];
      return `<button type="button" data-drive-voice="${voice.id}"><b>${voice.button}</b><small>${voice.detail}</small></button>`;
    }).join('');
    box.dataset.bound = '1';
    for (const button of box.querySelectorAll('[data-drive-voice]')) {
      button.onclick = () => selectDriveVoice(button.dataset.driveVoice, { announce: true });
    }
  }
  const switchButton = el('coachVoiceSwitch');
  if (switchButton && !switchButton.dataset?.bound) {
    switchButton.onclick = () => {
      selectDriveVoice(driveVoiceId === PRACTICE_VOICE ? COACH_VOICE : PRACTICE_VOICE, { announce: true });
    };
    if (switchButton.dataset) switchButton.dataset.bound = '1';
  }
  const endButton = el('coachEnd');
  if (endButton && !endButton.dataset?.bound) {
    endButton.onclick = () => { endPractice().catch(() => {}); };
    if (endButton.dataset) endButton.dataset.bound = '1';
  }
}

function selectDriveVoice(id, { announce = false } = {}) {
  const next = id === PRACTICE_VOICE ? PRACTICE_VOICE : COACH_VOICE;
  const changed = next !== driveVoiceId;
  try {
    driveVoiceId = writeDriveVoice(globalThis.localStorage, next);
  } catch {
    driveVoiceId = next;
  }
  paintDriveVoice();
  if (!announce || !changed || !session || session.status().stopped || hiddenByPage) return;
  const line = openingLine(session.prompt(), {
    resumed: true,
    voice: driveVoiceId,
    switched: driveVoiceId === COACH_VOICE
  });
  const shown = session.prompt() || 'Free talk whenever you are ready.';
  show(shown, line !== shown ? line : (lastFeedback || ''));
  speak(line);
}

function speechUnlocked() {
  const synth = globalThis.speechSynthesis;
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return Promise.resolve(true);
  return new Promise(resolve => {
    let done = false;
    const finish = ok => { if (!done) { done = true; resolve(ok); } };
    const utterance = new SpeechSynthesisUtterance(' ');
    utterance.volume = 0;
    utterance.onstart = () => finish(true);
    utterance.onend = () => finish(true);
    utterance.onerror = () => finish(false);
    setTimeout(() => finish(false), 400);
    try { synth.speak(utterance); } catch { finish(false); }
  });
}

// A mic request without a tap hangs on iOS, so the gate has to be on screen first.
export const DRIVE_AUTOSTART_MS = 300;
let autostartGeneration = 0;
let autostartAbort = null;

function micNeedsGesture(nav = globalThis.navigator) {
  const ua = String(nav?.userAgent || '');
  const platform = String(nav?.platform || '');
  if (/iPhone|iPad|iPod/i.test(`${ua} ${platform}`)) return true;
  return platform === 'MacIntel' && (Number(nav?.maxTouchPoints) || 0) > 1;
}

function coachIsOpen() {
  const overlay = el('coachOverlay');
  if (overlay && overlay.hidden === false) return true;
  try {
    return Boolean(session && !session.status().stopped);
  } catch {
    return false;
  }
}

function hideTapGate() {
  const gate = el('coachTapStart');
  if (gate) gate.hidden = true;
}

function showTapGate() {
  if (coachIsOpen()) {
    hideTapGate();
    return;
  }
  const gate = el('coachTapStart');
  if (gate) gate.hidden = false;
}

function abortAutostart() {
  autostartGeneration += 1;
  try { autostartAbort?.abort(); } catch { /* the request already ended */ }
  autostartAbort = null;
}

function stopMicTracks(stream) {
  stream?.getTracks?.().forEach(track => {
    try { track.stop(); } catch { /* already stopped */ }
  });
}

/**
 * Shows Tap to start immediately. iOS never asks for the microphone here.
 * Other browsers may start within a third of a second; a late result is ignored
 * once the coach is open or the user has tapped.
 */
export async function requestDriveAutostart() {
  showTapGate();
  try {
    loadPracticeMode();
    paintPracticeMode();
  } catch { /* the gate is already visible */ }
  audioReleased = false;
  if (micNeedsGesture()) return;
  const generation = autostartGeneration;
  let timedOut = false;
  let timer;
  const deadline = new Promise(resolve => {
    timer = setTimeout(() => {
      timedOut = true;
      if (generation === autostartGeneration) abortAutostart();
      showTapGate();
      resolve('timeout');
    }, DRIVE_AUTOSTART_MS);
    timer.unref?.();
  });
  const live = () => generation === autostartGeneration && !timedOut && !coachIsOpen();
  try {
    const ctx = ensureContext();
    if (!live()) return;
    const resume = Promise.resolve(ctx.resume?.()).then(() => 'resumed', () => 'resumed');
    const resumed = await Promise.race([resume, deadline]);
    if (resumed === 'timeout' || !live()) return;
    if (ctx.state !== 'running' || !navigator.mediaDevices?.getUserMedia) return;
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    autostartAbort = controller;
    const request = navigator.mediaDevices.getUserMedia({
      audio: RAW_MIC,
      ...(controller ? { signal: controller.signal } : {})
    });
    request.then(stream => {
      if (generation !== autostartGeneration || coachIsOpen()) stopMicTracks(stream);
    }, () => {});
    const opened = await Promise.race([
      request.then(stream => ({ stream }), () => null),
      deadline
    ]);
    if (opened === 'timeout' || !opened?.stream || !live()) {
      if (opened?.stream) stopMicTracks(opened.stream);
      return;
    }
    const speech = await Promise.race([
      speechUnlocked().then(ok => (ok ? 'speech' : 'silent'), () => 'silent'),
      deadline
    ]);
    if (speech !== 'speech' || ctx.state !== 'running' || !live()) {
      stopMicTracks(opened.stream);
      return;
    }
    clearTimeout(timer);
    hideTapGate();
    startDrive(opened.stream);
  } catch {
    if (generation !== autostartGeneration || coachIsOpen()) return;
    showTapGate();
  }
}

export function mountDriveCoach(deps) {
  savedDeps = deps;
  fileTest = new URLSearchParams(location.search).has('coachTest');
  el('coachTestRow').hidden = !fileTest;
  loadDriveVoice();
  loadPracticeMode();
  ensurePitchLane();
  bindDriveVoiceControls();
  bindPracticeMode();
  paintDriveVoice();
  paintPracticeMode();
  startDrive = alreadyOpen => {
    abortAutostart();
    hideTapGate();
    audioReleased = false;
    const resumed = Boolean(session && !session.status().stopped);
    ensureSession();
    // A previous denial left the coach paused. This tap is the new start.
    userPaused = false;
    const opening = openingLine(session.prompt(), { resumed, voice: driveVoiceId });
    const ctx = ensureContext();
    if (!ctx) return;
    // Cover the sheet before it exists. The statechange it causes must not pause the coach.
    starting = true;
    awaitingPermission = !fileTest && !alreadyOpen && Boolean(navigator.mediaDevices?.getUserMedia);
    // Unlock output and choose play-and-record before the prompt, still inside this tap.
    armOutput(ctx);
    let micPromise = alreadyOpen ? Promise.resolve(alreadyOpen) : null;
    if (!alreadyOpen && awaitingPermission) {
      try { micPromise = navigator.mediaDevices.getUserMedia({ audio: RAW_MIC }); }
      catch (error) { micPromise = Promise.reject(error); }
    }
    const ready = ensureStayAwake().arm();
    const spoken = speak(opening);
    primeDeviceSpeech();
    const overlay = el('coachOverlay');
    if (overlay) {
      overlay.hidden = false;
      hideTapGate();
      overlay.focus();
    }
    begin(ready, micPromise, { opening, spoken }).catch(error => {
      el('coachResume').hidden = false;
      show('The microphone did not start.', error.message || 'Tap to continue.');
    });
  };
  const clicked = () => startDrive(null);
  el('startCoach').onclick = clicked;
  el('coachResume').onclick = clicked;
  const tap = el('coachTapStart');
  if (tap && !tap.dataset?.bound) {
    tap.onclick = () => {
      abortAutostart();
      tap.hidden = true;
      startDrive(null);
    };
    if (tap.dataset) tap.dataset.bound = '1';
  }
  el('coachFile').onchange = () => {
    const ready = (!session || session.status().stopped) ? ensureStayAwake().arm() : null;
    consumeFile(el('coachFile').files?.[0], ready);
  };
  bindVisibility();
  if (!pagehideBound) {
    pagehideBound = true;
    window.addEventListener('pagehide', () => {
      if (!session?.status?.().stopped && !practiceOver) return;
      publishEntry(session?.finalEntry?.());
    });
  }
  deviceChangeHandler = () => {
    if (audioReleased || !session || session.status().stopped || hiddenByPage || userPaused) return;
    // The permission grant itself changes the route while the microphone is still opening.
    if (!stream || startupCoversInterruption({ awaitingPermission, starting, micOpenedAt, now: Date.now() })) return;
    recover();
  };
  navigator.mediaDevices?.addEventListener?.('devicechange', deviceChangeHandler);
  window.addEventListener('online', () => {
    const flushed = session?.flushSaves(true);
    for (const entry of flushed?.sent || []) deps.save(entry);
  });
  const focus = el('coachFocus');
  if (focus && !focus.dataset?.bound) {
    focus.onclick = () => {
      const on = !readPitchLane(globalThis.localStorage);
      writePitchLane(globalThis.localStorage, on);
      ensurePitchLane();
    };
    if (focus.dataset) focus.dataset.bound = '1';
  }
  window.__liltDriveCoach = {
    setPitchLane(on) {
      writePitchLane(globalThis.localStorage, on);
      ensurePitchLane();
    },
    feed(samples, sampleRate = SAMPLE_RATE) {
      const audio = sampleRate === SAMPLE_RATE ? samples : resampleLinear(samples, sampleRate, SAMPLE_RATE);
      detector?.push(audio);
    },
    speaking: () => speaking,
    status: () => session?.status() || null,
    lastFeedback: () => lastFeedback,
    audioContext: () => audioContext,
    awake: () => ensureStayAwake().status()
  };
}

function ensureSession() {
  if (session && !session.status().stopped) return session;
  practiceOver = false;
  const endButton = el('coachEnd');
  if (endButton) {
    endButton.hidden = false;
    endButton.textContent = 'End practice';
  }
  const problems = el('coachProblems');
  if (problems) {
    problems.hidden = true;
    problems.textContent = '';
  }
  const conversing = practiceMode === 'conversation';
  const switchButton = el('coachVoiceSwitch');
  if (switchButton) switchButton.hidden = false;
  session = createCoachSession({
    plannedMinutes: savedDeps.getPlanned(),
    routineId: savedDeps.getRoutine(),
    lines: conversing ? [] : savedDeps.getLines(),
    now: Date.now(),
    practice: conversing ? 'conversation' : 'phrases'
  });
  detector = createTurnDetector({
    sampleRate: SAMPLE_RATE,
    onTurn,
    ...(conversing ? { maxTurnSec: 28, endSilenceMs: 2000 } : {})
  });
  detector.setExpectation(voicedExpectation());
  const done = el('coachDone');
  if (done) done.hidden = !conversing;
  const commands = el('coachCommands');
  if (commands) {
    commands.hidden = false;
    commands.textContent = conversing
      ? 'Answer in your own words. A two second pause, or Done talking, ends the answer. You can say next, pause, switch voice, or end practice.'
      : 'You can say next phrase, say it again, pause, how am I doing, switch voice, Aurora, Bella, or end practice. End practice stops the session.';
  }
  lastFeedback = '';
  statusHeld = false;
  guideRetired = false;
  judging = false;
  showHeard('');
  const guide = el('coachGuide');
  if (guide) guide.hidden = false;
  return session;
}

async function failMic(error) {
  const copy = micFailureCopy(error);
  // Set before any await so a context that returns to running cannot unpause a coach with no microphone.
  userPaused = true;
  session?.interrupt('mic-denied');
  const resumeButton = el('coachResume');
  if (resumeButton) resumeButton.hidden = false;
  show(copy.line, copy.hint);
  try { await speak(copy.say); } catch { /* the screen still says what to do */ }
}

async function begin(ready, micPromise = null, { opening = '', spoken = null } = {}) {
  bindVisibility();
  starting = true;
  let mode = 'manual';
  try { mode = await ready; } catch { mode = 'manual'; }
  showAwake(mode);
  userPaused = false;
  ensureSession();
  if (session.status().paused) session.resumeAfterInterrupt();
  hiddenByPage = false;
  const resumeButton = el('coachResume');
  if (resumeButton) resumeButton.hidden = true;
  const listening = 'I am listening.';
  show(session.prompt() || 'Free talk whenever you are ready.', lastFeedback || listening);
  try {
    if (fileTest) {
      awaitingPermission = false;
      await context();
      return;
    }
    let opened = null;
    try {
      opened = micPromise ? await micPromise : await navigator.mediaDevices.getUserMedia({ audio: RAW_MIC });
    } catch (error) {
      awaitingPermission = false;
      await failMic(error);
      return;
    }
    awaitingPermission = false;
    const since = Date.now();
    await listen(opened);
    if (!(await framesFlowing(since))) await listen();
    if (!(await framesFlowing(Date.now()))) throw new Error('The microphone is open but not sending sound. Tap to continue.');
    const played = spoken ? await spoken : true;
    const decision = afterMicRequest({ granted: true, openingPlayed: Boolean(played) });
    if (decision.replayOpening && opening && session && !session.status().stopped && !hiddenByPage) await speak(opening);
  } finally {
    starting = false;
    awaitingPermission = false;
  }
}

async function consumeFile(file, ready) {
  if (!file) return;
  if (!session || session.status().stopped) await begin(ready || ensureStayAwake().arm());
  const ctx = await context();
  const decoded = await ctx.decodeAudioData(await file.arrayBuffer());
  const mixed = decoded.getChannelData(0);
  const samples = decoded.sampleRate === SAMPLE_RATE ? mixed : resampleLinear(mixed, decoded.sampleRate, SAMPLE_RATE);
  detector.push(samples);
  detector.push(new Float32Array(SAMPLE_RATE));
}

export function coachForTest(deps) {
  clock = deps.now;
  return { createSession: deps.createSession, feed: samples => detector?.push(samples) };
}
