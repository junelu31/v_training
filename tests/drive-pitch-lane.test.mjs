import { test } from 'node:test';
import assert from 'node:assert/strict';
import { synthesizeWords } from '../drive-dsp.js';
import {
  createPitchLane,
  extractContours,
  fittedLabelX,
  holdValue,
  normalizeResonance,
  pitchDeviation,
  readLiveHop,
  resonanceDeviation,
  resonanceLaneY,
  smoothContour,
  trimPitchLead,
  weightThickness
} from '../drive-pitch-lane.js';

test('pitch deviation is green, amber, or red', () => {
  assert.equal(pitchDeviation(180, 180, 160), 'on');
  assert.equal(pitchDeviation(205, 180, 160), 'drift');
  assert.equal(pitchDeviation(260, 180, 160), 'off');
  assert.equal(pitchDeviation(140, 180, 160), 'off');
  assert.equal(pitchDeviation(NaN, 180, 160), 'none');
});

test('resonance deviation follows Aurora and treats a heavy voice as off', () => {
  assert.equal(resonanceDeviation(1800, 1800), 'on');
  assert.equal(resonanceDeviation(2100, 1800), 'drift');
  assert.equal(resonanceDeviation(1400, 1800), 'off');
  assert.equal(resonanceDeviation(1800, 1800, { h1h2: -10 }), 'off');
  assert.equal(normalizeResonance(1800, 1800), 0);
  assert.ok(normalizeResonance(2200, 1800) > 0);
  assert.equal(normalizeResonance(0, 1800), null);
});

test('a gap holds the last resonance and does not become zero', () => {
  const points = [
    { t: 0.1, f2: 1700 },
    { t: 0.2, f2: 2100 },
    { t: 0.55, f2: 1600 }
  ];
  assert.equal(holdValue(points, 0.05, 'f2'), null);
  assert.equal(holdValue(points, 0.4, 'f2'), 2100);
  assert.equal(holdValue(points, 0.7, 'f2'), 1600);
  assert.notEqual(holdValue(points, 0.4, 'f2'), 0);
  const smoothed = smoothContour([{ t: 0, f2: 1000 }, { t: 0.1, f2: 5000 }, { t: 0.2, f2: 1100 }], 'f2', 1);
  assert.ok(smoothed[1].f2 < 5000);
});

test('a clip contour has pitch and vowel resonance, and a silent gap holds F2', () => {
  const made = synthesizeWords([
    { text: 'ee', ms: 280, f0: 190, f1: 350, f2: 2200, seed: 3, gapMs: 160 },
    { text: 'ah', ms: 280, f0: 170, f1: 700, f2: 1200, seed: 4, gapMs: 0 }
  ]);
  const contour = extractContours(made.samples, 16000);
  assert.ok(contour.pitch.length > 4);
  assert.ok(contour.resonance.length > 2);
  assert.ok(contour.resonance.every(point => point.f2 > 400));
  const early = contour.resonance[0];
  const held = holdValue(contour.resonance, early.t + 0.05, 'f2');
  assert.ok(held > 400);
  assert.notEqual(held, 0);
  const hop = made.samples.subarray(400, 1600);
  const first = readLiveHop(hop, 16000, {});
  const gap = readLiveHop(new Float32Array(800), 16000, { f2: first.f2, h1h2: first.h1h2, measureFormant: false });
  assert.equal(gap.voiced, false);
  assert.equal(gap.f2, first.f2);
  assert.notEqual(gap.f2, 0);
});

test('the pitch trace drops a leading unvoiced or off-pitch frame', () => {
  const trimmed = trimPitchLead([
    { t: 0, hz: NaN },
    { t: 0.02, hz: 40 },
    { t: 0.04, hz: 180 },
    { t: 0.06, hz: 182 },
    { t: 0.08, hz: 179 },
    { t: 0.1, hz: 181 }
  ]);
  assert.equal(trimmed[0].hz, 180);
  assert.ok(trimmed.every(point => point.hz > 100));
  const kept = trimPitchLead([
    { t: 0, hz: 180 },
    { t: 0.02, hz: 181 },
    { t: 0.04, hz: NaN },
    { t: 0.06, hz: 179 },
    { t: 0.08, hz: 180 }
  ]);
  assert.equal(kept.length, 5);
  assert.equal(Number.isFinite(kept[2].hz), false);
});

test('the resonance label stays inside a short lane', () => {
  const x = fittedLabelX(90, 52);
  assert.ok(x >= 8);
  assert.ok(x + 52 <= 90);
});

test('a live formant hop waits for a full frame and stays off the sample push', () => {
  const canvas = {
    hidden: true,
    clientWidth: 320,
    clientHeight: 180,
    width: 0,
    height: 0,
    getContext() {
      return new Proxy({}, {
        get(_target, prop) {
          if (prop === 'createLinearGradient') return () => ({ addColorStop() {} });
          if (prop === 'measureText') return () => ({ width: 20 });
          return () => {};
        },
        set() { return true; }
      });
    }
  };
  const lane = createPitchLane(canvas);
  lane.setEnabled(true);
  const made = synthesizeWords([{ text: 'ee', ms: 180, f0: 190, f1: 350, f2: 2100, seed: 8, gapMs: 0 }]);
  lane.pushSamples(made.samples, 16000);
  assert.equal(lane.livePoints().length, 0);
  assert.ok(lane.queuedSamples() >= 2560);
  lane.drain(1000);
  assert.ok(lane.livePoints().some(point => point.f2 > 400));
  lane.stop();
});

test('ee and oo land in different places on the resonance lane', () => {
  const lane = createPitchLane({
    hidden: true,
    clientWidth: 360,
    clientHeight: 220,
    width: 0,
    height: 0,
    getContext() { return null; }
  });
  lane.setEnabled(true);
  const feed = (f2, ms) => {
    const made = synthesizeWords([{ text: 'v', ms, f0: 180, f1: f2 > 1500 ? 320 : 300, f2, bw2: 80, seed: 3, gapMs: 0 }]);
    const pcm = resample48(made.samples);
    lane.pushSamples(pcm, 48000);
    let guard = 0;
    while (lane.queuedSamples() >= 2560 && guard < 6) {
      lane.drain(ms + guard);
      guard += 1;
    }
  };
  feed(2300, 200);
  const bright = lane.livePoints().filter(point => Number.isFinite(point.f2));
  feed(900, 200);
  const points = lane.livePoints().filter(point => Number.isFinite(point.f2));
  assert.ok(bright.length >= 1, 'ee produced no F2');
  assert.ok(points.length >= 2, 'oo produced no F2');
  const ee = bright[bright.length - 1].f2;
  const oo = points[points.length - 1].f2;
  assert.ok(ee > 1600, `ee F2 ${ee}`);
  assert.ok(oo < 1400, `oo F2 ${oo}`);
  const height = 120;
  const yEe = resonanceLaneY(ee, 0, height);
  const yOo = resonanceLaneY(oo, 0, height);
  assert.ok(yEe < yOo - height * 0.25, `ee y ${yEe} should sit well above oo y ${yOo}`);
  const heavy = weightThickness(-12);
  const light = weightThickness(6);
  assert.ok(heavy > light);
  assert.ok(points.some(point => Number.isFinite(point.h1h2)));
  lane.stop();
});

function resample48(samples16) {
  const out = new Float32Array(Math.round(samples16.length * 48000 / 16000));
  for (let i = 0; i < out.length; i++) {
    const at = i * 16000 / 48000;
    const left = Math.floor(at);
    const frac = at - left;
    const a = samples16[left] || 0;
    const b = samples16[Math.min(samples16.length - 1, left + 1)] || 0;
    out[i] = a + (b - a) * frac;
  }
  return out;
}
