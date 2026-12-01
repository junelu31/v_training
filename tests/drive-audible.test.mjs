import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { synthesizeWords } from '../drive-dsp.js';
import { createCoachSession, drillWords } from '../drive-coach.js';
import { fragmentWords, voiceKey } from '../drive-voice.js';
import { VOICE_CLIPS } from '../drive-voice-clips.js';

const courseHost = {};
globalThis.window = courseHost;
await import('../course.js');
const content = courseHost.COURSE_CONTENT;
const goal = { pitch: [160, 210], brightness: [-16, -10] };

function burst(partial, count) {
  const frames = [];
  for (let i = 0; i < count; i += 1) {
    frames.push({
      t: i * 0.02,
      rms: 0.08,
      voiced: true,
      hz: partial.hz,
      f1: 450,
      f2: partial.f2 ?? 1900,
      f2Local: partial.f2 ?? 1900,
      f3: 2800,
      vtl: 14.8,
      tilt: partial.tilt ?? -5,
      resonance: -8,
      brightness: -12,
      centroid: 1500,
      h1h2: partial.h1h2 ?? 2,
      fry: 0,
      confidence: 0.9,
      unstable: false,
      support: 20,
      vowel: true,
      startHz: partial.hz,
      endHz: partial.hz
    });
  }
  return frames;
}

function installAudio({ suspended = false } = {}) {
  const started = [];
  const fetched = [];
  class FakeAudioContext {
    constructor() {
      this.state = suspended ? 'suspended' : 'running';
      this.sampleRate = 48000;
      this.currentTime = 0;
      this.destination = {};
    }
    resume() { return Promise.resolve(); }
    addEventListener() {}
    removeEventListener() {}
    createGain() { return { gain: { value: 1 }, connect() {}, disconnect() {} }; }
    createBuffer(_ch, length, rate) {
      return {
        numberOfChannels: 1,
        length,
        sampleRate: rate,
        duration: length / rate,
        getChannelData: () => new Float32Array(length),
        copyToChannel() {}
      };
    }
    createBufferSource() {
      const source = {
        buffer: null,
        connect() {},
        start() {
          started.push(source.buffer?.url || fetched.at(-1) || 'buffer');
          source.onended?.();
        },
        stop() {},
        addEventListener() {}
      };
      return source;
    }
    createScriptProcessor() {
      const node = { onaudioprocess: null, connect() {}, disconnect() {} };
      FakeAudioContext.latestProcessor = node;
      return node;
    }
    createMediaStreamSource() { return { connect() {}, disconnect() {} }; }
    decodeAudioData() {
      const made = synthesizeWords([{ text: 'ee', ms: 140, f0: 190, f1: 350, f2: 2100, seed: 5, gapMs: 0 }]);
      const samples = made.samples;
      const buffer = {
        url: fetched.at(-1) || '',
        numberOfChannels: 1,
        length: samples.length,
        sampleRate: 16000,
        duration: 0.06,
        getChannelData: () => samples,
        copyToChannel() {}
      };
      return Promise.resolve(buffer);
    }
    close() { this.state = 'closed'; return Promise.resolve(); }
  }
  const element = id => ({
    id,
    hidden: id !== 'coachPitchLane',
    textContent: '',
    dataset: {},
    style: {},
    classList: { toggle() {} },
    attributes: {},
    clientWidth: 360,
    clientHeight: 200,
    width: 0,
    height: 0,
    setAttribute(name, value) { this.attributes[name] = String(value); },
    getAttribute(name) { return this.attributes[name]; },
    getContext() {
      return new Proxy({}, {
        get(_t, prop) {
          if (prop === 'createLinearGradient') return () => ({ addColorStop() {} });
          if (prop === 'measureText') return () => ({ width: 24 });
          return () => {};
        },
        set() { return true; }
      });
    },
    focus() {},
    play: () => Promise.resolve(),
    pause() {},
    addEventListener() {},
    removeEventListener() {}
  });
  const elements = new Map();
  globalThis.document = {
    visibilityState: 'visible',
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, element(id));
      return elements.get(id);
    },
    addEventListener() {},
    removeEventListener() {},
    createElement: () => element('node'),
    querySelectorAll: () => []
  };
  globalThis.location = { search: '' };
  const store = new Map();
  globalThis.localStorage = {
    getItem: key => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: key => store.delete(key)
  };
  globalThis.fetch = async url => {
    fetched.push(String(url));
    return { ok: true, arrayBuffer: async () => new ArrayBuffer(16), json: async () => ({}) };
  };
  globalThis.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  globalThis.window = {
    AudioContext: FakeAudioContext,
    webkitAudioContext: FakeAudioContext,
    addEventListener() {},
    SpeechSynthesisUtterance: globalThis.SpeechSynthesisUtterance,
    speechSynthesis: { cancel() {}, speak(utterance) { utterance.onend?.(); } }
  };
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      platform: 'MacIntel',
      maxTouchPoints: 0,
      mediaDevices: {
        getUserMedia: async () => ({
          getTracks: () => [{ stop() {}, addEventListener() {}, readyState: 'live', enabled: true }],
          getAudioTracks: () => [{ stop() {}, addEventListener() {}, readyState: 'live', enabled: true }]
        }),
        addEventListener() {},
        removeEventListener() {}
      },
      onLine: true
    }
  });
  return { started, fetched, elements, FakeAudioContext };
}

function missingSolo(content) {
  const phrases = content.drills.map(drill => drill.phrase).filter(Boolean);
  for (const line of phrases) {
    const word = drillWords(line).find(item => !VOICE_CLIPS[`~${fragmentWords(item).join(' ')}`]);
    if (word) return { phrase: line, word };
  }
  return null;
}

describe('audible Aurora feedback', { concurrency: false }, () => {
  test('a word with no solo clip and an unbaked coach line still play Aurora', async () => {
    const audio = installAudio();
    const ui = await import(`../drive-ui.js?audible-word=${Math.random()}`);
    const found = missingSolo(content);
    assert.ok(found, 'expected a drill word with no solo Aurora clip');
    ui.mountDriveCoach({
      getPlanned: () => 30,
      getRoutine: () => 'week-1',
      getLines: () => [found.phrase],
      getGoal: () => goal,
      save() {}
    });
    document.getElementById('startCoach').onclick();
    const played = await ui.playCoachText(found.word);
    assert.equal(played, true);
    assert.ok(audio.started.length >= 1);
    assert.ok(audio.fetched.some(url => url.startsWith('voice/') && !url.includes('af_bella')));
    assert.equal(audio.fetched.some(url => url.includes('af_bella')), false);
    const again = audio.started.length;
    const cue = await ui.playCoachText('This cue has never been baked.', { standIn: true });
    assert.equal(cue, true);
    assert.ok(audio.started.length > again);
    const uiSource = readFileSync(new URL('../drive-ui.js', import.meta.url), 'utf8');
    const callback = uiSource.slice(uiSource.indexOf('processor.onaudioprocess'), uiSource.indexOf('if (direct)'));
    assert.equal(callback.includes('readLiveHop'), false);
    assert.equal(callback.includes('extractContours'), false);
    assert.equal(uiSource.includes('if (coach) return false'), false);
  });

  test('a suspended word slice settles and leaves the coach able to speak again', { timeout: 20000 }, async () => {
    installAudio({ suspended: true });
    const ui = await import(`../drive-ui.js?audible-slice=${Math.random()}`);
    ui.mountDriveCoach({
      getPlanned: () => 30,
      getRoutine: () => 'week-1',
      getLines: () => ['Mmm—maybe we meet near noon.'],
      getGoal: () => goal,
      save() {}
    });
    document.getElementById('startCoach').onclick();
    const played = await ui.speakWordSlice('maybe', { start: 0.1, end: 0.4 });
    assert.equal(played, false);
    assert.equal(globalThis.window.__liltDriveCoach.speaking(), false);
  });

  test('ten missed phrases each reach the next turn with Aurora audio', async () => {
    const audio = installAudio();
    const ui = await import(`../drive-ui.js?audible-drive=${Math.random()}`);
    const week = content.drives.find(drive => drive.id === 'week-1');
    const lines = week.lines.slice(0, 10).map(id => content.drills.find(drill => drill.id === id).phrase);
    ui.mountDriveCoach({
      getPlanned: () => 30,
      getRoutine: () => 'week-1',
      getLines: () => lines,
      getGoal: () => goal,
      save() {}
    });
    document.getElementById('startCoach').onclick();
    const session = createCoachSession({ lines, now: 0 });
    const low = [
      ...burst({ hz: 185 }, 8),
      ...burst({ hz: 120, f2: 1200, h1h2: -12, tilt: -12 }, 8),
      ...burst({ hz: 185 }, 8)
    ];
    for (let index = 0; index < lines.length; index += 1) {
      const before = audio.started.length;
      const plan = ui.planCoachTurn({
        session,
        turn: { frames: low, snrDb: 18, voicedFraction: 0.6, tooNoisy: false, sampleRate: 16000, samples: new Float32Array(1600), hopVoicedMs: 800 },
        heard: lines[index],
        goal,
        at: 1000 + index
      });
      const spoken = plan.type === 'word' ? plan.model : (plan.feedbackText || plan.model || lines[index]);
      assert.ok(spoken, `phrase ${index + 1} had nothing to say`);
      const played = await ui.playCoachText(spoken);
      assert.equal(played, true, `phrase ${index + 1} was silent`);
      assert.ok(audio.started.length > before, `phrase ${index + 1} started no clip`);
      assert.equal(globalThis.window.__liltDriveCoach.speaking(), false);
      if (session.prompt() === lines[index]) session.command('next');
    }
    assert.notEqual(session.prompt(), lines[0]);
  });

  test('enabling Focus after the opening clip still stores a target contour', async () => {
    const phrase = content.drills.find(drill => VOICE_CLIPS[voiceKey(drill.phrase)])?.phrase;
    installAudio();
    const ui = await import(`../drive-ui.js?audible-focus=${Math.random()}`);
    ui.mountDriveCoach({
      getPlanned: () => 30,
      getRoutine: () => 'week-1',
      getLines: () => [phrase],
      getGoal: () => goal,
      save() {}
    });
    document.getElementById('startCoach').onclick();
    await ui.playCoachText(phrase);
    globalThis.window.__liltDriveCoach.setPitchLane(true);
    const { cachedContour } = await import('../drive-pitch-lane.js');
    const url = VOICE_CLIPS[voiceKey(phrase)];
    assert.ok(cachedContour(url)?.pitch?.length || cachedContour(url)?.resonance, 'Focus had no target contour');
    const processor = ui && document.getElementById('coachPitchLane');
    assert.equal(processor.hidden, false);
  });
});
