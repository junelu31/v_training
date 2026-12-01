import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1';

function installPage({ ios = false, hang = false } = {}) {
  const paintCalls = [];
  const paintContext = new Proxy({}, {
    get(_target, prop) {
      if (prop === 'createLinearGradient') return () => ({ addColorStop() {} });
      if (prop === 'measureText') return () => ({ width: 36 });
      if (typeof prop === 'symbol') return undefined;
      return () => { paintCalls.push(String(prop)); };
    },
    set(_target, prop) {
      paintCalls.push(`set:${String(prop)}`);
      return true;
    }
  });
  const elements = new Map();
  const element = id => {
    const node = {
      id,
      hidden: true,
      textContent: '',
      style: {},
      dataset: {},
      classList: { toggle() {} },
      attributes: {},
      setAttribute(name, value) { node.attributes[name] = String(value); },
      getAttribute(name) { return node.attributes[name]; },
      focus() {},
      play: () => Promise.resolve(),
      pause() {},
      addEventListener() {},
      removeEventListener() {}
    };
    if (id === 'coachPitchLane') {
      node.clientWidth = 360;
      node.clientHeight = 200;
      node.width = 0;
      node.height = 0;
      node.getContext = () => paintContext;
    }
    return node;
  };
  const contexts = [];
  class FakeAudioContext {
    constructor() {
      this.state = 'running';
      this.sampleRate = 48000;
      this.currentTime = 0;
      this.destination = {};
      contexts.push(this);
    }
    resume() { this.state = 'running'; return Promise.resolve(); }
    createGain() { return { gain: { value: 1 }, connect() {}, disconnect() {} }; }
    createBuffer() { return { duration: 0.02, length: 8, sampleRate: 48000, getChannelData: () => new Float32Array(8) }; }
    createBufferSource() {
      return { buffer: null, loop: false, connect() {}, start() {}, stop() {}, addEventListener() {} };
    }
    createScriptProcessor() {
      return { connect() {}, disconnect() {}, addEventListener() {} };
    }
    createMediaStreamSource() {
      return { connect() {}, disconnect() {} };
    }
    addEventListener() {}
    removeEventListener() {}
    close() { this.state = 'closed'; return Promise.resolve(); }
  }
  const micCalls = [];
  const pendingMics = [];
  const track = () => {
    const row = { readyState: 'live', enabled: true, stop() { row.readyState = 'ended'; row.stopped = true; }, stopped: false, addEventListener() {} };
    return row;
  };
  const stream = () => {
    const tracks = [track()];
    return { getTracks: () => tracks, getAudioTracks: () => tracks };
  };
  globalThis.document = {
    visibilityState: 'visible',
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, element(id));
      return elements.get(id);
    },
    addEventListener() {},
    removeEventListener() {},
    createElement: () => element('node')
  };
  globalThis.location = { search: '?drive=start', hash: '' };
  globalThis.fetch = async () => ({ ok: false, arrayBuffer: async () => new ArrayBuffer(0), json: async () => ({}) });
  globalThis.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  globalThis.localStorage = { store: new Map(), getItem(key) { return this.store.get(key) ?? null; }, setItem(key, value) { this.store.set(key, String(value)); }, removeItem(key) { this.store.delete(key); } };
  globalThis.performance = { now: () => 0 };
  globalThis.devicePixelRatio = 1;
  let frames = 0;
  globalThis.requestAnimationFrame = cb => {
    if (frames > 1) return 0;
    frames += 1;
    setTimeout(cb, 0);
    return frames;
  };
  globalThis.cancelAnimationFrame = () => {};
  globalThis.window = {
    AudioContext: FakeAudioContext,
    webkitAudioContext: FakeAudioContext,
    addEventListener() {},
    SpeechSynthesisUtterance: globalThis.SpeechSynthesisUtterance,
    speechSynthesis: { cancel() {}, speak(utterance) { utterance.onend?.(); } },
    __liltDriveCoach: null
  };
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    value: {
      userAgent: ios ? IPHONE : 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
      platform: ios ? 'iPhone' : 'MacIntel',
      maxTouchPoints: ios ? 5 : 0,
      mediaDevices: {
        getUserMedia() {
          micCalls.push(Date.now());
          if (hang) {
            return new Promise((resolve, reject) => pendingMics.push({ resolve, reject }));
          }
          return Promise.resolve(stream());
        },
        addEventListener() {}
      },
      wakeLock: { request: () => Promise.resolve({ release: () => Promise.resolve(), addEventListener() {}, removeEventListener() {} }) },
      onLine: true
    }
  });
  return {
    elements,
    paintCalls,
    contexts,
    micCalls,
    rejectMic: () => pendingMics.forEach(item => item.reject(new Error('NotAllowedError')))
  };
}

async function mount(page) {
  const ui = await import(`../drive-ui.js?autostart=${Math.random()}`);
  ui.mountDriveCoach({
    getPlanned: () => 30,
    getRoutine: () => 'week-1',
    getLines: () => ['Mmm—maybe we meet near noon.'],
    getGoal: () => ({ pitch: [160, 210], brightness: [-16, -10] }),
    save() {}
  });
  return ui;
}

describe('drive autostart', { concurrency: false }, () => {
test('a hanging microphone on drive=start shows Tap to start and a late rejection stays off an open coach', async () => {
  const page = installPage({ hang: true });
  const ui = await mount(page);
  const pending = ui.requestDriveAutostart();
  const gate = page.elements.get('coachTapStart');
  const overlay = page.elements.get('coachOverlay');
  assert.equal(gate.hidden, false);
  assert.equal(overlay.hidden, true);
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(page.micCalls.length, 1);
  page.elements.get('startCoach').onclick();
  assert.equal(overlay.hidden, false);
  assert.equal(gate.hidden, true);
  page.rejectMic();
  await pending;
  await new Promise(resolve => setTimeout(resolve, ui.DRIVE_AUTOSTART_MS + 40));
  assert.equal(overlay.hidden, false);
  assert.equal(gate.hidden, true, 'a late autostart failure covered the coach');
});

test('iPhone drive=start shows Tap to start without asking for the microphone', async () => {
  const page = installPage({ ios: true });
  const ui = await mount(page);
  const gate = page.elements.get('coachTapStart');
  const started = ui.requestDriveAutostart();
  assert.equal(gate.hidden, false);
  assert.equal(page.micCalls.length, 0);
  assert.equal(page.contexts.length, 0);
  await started;
  assert.equal(page.micCalls.length, 0);
  page.elements.get('coachTapStart').onclick();
  assert.equal(page.elements.get('coachOverlay').hidden, false);
  assert.equal(gate.hidden, true);
  assert.ok(page.micCalls.length >= 1, 'Tap to start did not ask for the microphone');
});

test('Focus still toggles the lanes while the coach is open', async () => {
  const page = installPage({ ios: true });
  const ui = await mount(page);
  const uiSource = readFileSync(new URL('../drive-ui.js', import.meta.url), 'utf8');
  const fn = uiSource.slice(uiSource.indexOf('export async function requestDriveAutostart'), uiSource.indexOf('export function mountDriveCoach'));
  assert.ok(fn.indexOf('showTapGate()') < fn.indexOf('await '));
  await ui.requestDriveAutostart();
  page.elements.get('coachTapStart').onclick();
  const overlay = page.elements.get('coachOverlay');
  const gate = page.elements.get('coachTapStart');
  const canvas = page.elements.get('coachPitchLane');
  const focus = page.elements.get('coachFocus');
  assert.equal(overlay.hidden, false);
  assert.equal(gate.hidden, true);
  focus.onclick();
  assert.equal(focus.getAttribute('aria-pressed'), 'true');
  assert.equal(canvas.hidden, false);
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.ok(page.paintCalls.includes('fillRect'), 'the lanes did not paint');
  const toggle = { checked: false };
  toggle.onchange = () => {
    const on = !readPressed();
    globalThis.window.__liltDriveCoach.setPitchLane(on);
    toggle.checked = on;
  };
  const readPressed = () => focus.getAttribute('aria-pressed') === 'true';
  toggle.onchange();
  assert.equal(canvas.hidden, true);
  assert.equal(gate.hidden, true);
  assert.equal(overlay.hidden, false);
  focus.onclick();
  assert.equal(canvas.hidden, false);
  assert.equal(gate.hidden, true);
});
});
