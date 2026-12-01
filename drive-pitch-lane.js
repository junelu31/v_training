// Pitch and resonance match lanes for Drive. Contours come from the same
// analyzePcm path as grading. A gap keeps the last real value so a consonant
// does not drop the trace to zero.

import { analyzePcm, estimatePitch, highpass, resampleLinear, SAMPLE_RATE } from './drive-dsp.js';

export const PITCH_LANE_KEY = 'lilt-pitch-lane';
export const ON_SEMITONES = 1.5;
export const DRIFT_SEMITONES = 3;
export const RESONANCE_F2_LO = 650;
export const RESONANCE_F2_HI = 2700;

/** Screen y for a live F2. High vowels sit toward the top. Missing F2 is not drawn. */
export function resonanceLaneY(f2, top, height) {
  if (!Number.isFinite(f2) || f2 <= 0 || !(height > 0)) return null;
  const span = RESONANCE_F2_HI - RESONANCE_F2_LO;
  const clamped = Math.max(RESONANCE_F2_LO, Math.min(RESONANCE_F2_HI, f2));
  const frac = (clamped - RESONANCE_F2_LO) / span;
  return top + height - frac * (height - 8) - 4;
}

export function readPitchLane(storage) {
  try {
    const value = storage?.getItem?.(PITCH_LANE_KEY);
    return value === '1' || value === 'true';
  } catch {
    return false;
  }
}

export function writePitchLane(storage, on) {
  const next = Boolean(on);
  try { storage?.setItem?.(PITCH_LANE_KEY, next ? '1' : '0'); } catch { /* private mode */ }
  return next;
}

export function semitoneGap(live, target) {
  if (!Number.isFinite(live) || !Number.isFinite(target) || live <= 0 || target <= 0) return null;
  return 12 * Math.log2(live / target);
}

/** on within 1.5 semitones, drift until 3, off past that or under the pitch floor. */
export function pitchDeviation(liveHz, targetHz, floorHz) {
  if (!Number.isFinite(liveHz) || liveHz <= 0) return 'none';
  if (Number.isFinite(floorHz) && liveHz < floorHz) return 'off';
  const gap = semitoneGap(liveHz, targetHz);
  if (gap == null) return 'none';
  const abs = Math.abs(gap);
  if (abs <= ON_SEMITONES) return 'on';
  if (abs <= DRIFT_SEMITONES) return 'drift';
  return 'off';
}

/**
 * Resonance is compared with Aurora at the same moment, so the vowel itself
 * does not paint the whole lane dark or bright. Dark or heavy is off.
 */
export function resonanceDeviation(liveF2, targetF2, { h1h2 = null } = {}) {
  if (!Number.isFinite(liveF2) || liveF2 <= 0) return 'none';
  if (Number.isFinite(h1h2) && h1h2 < -8) return 'off';
  const gap = semitoneGap(liveF2, targetF2);
  if (gap == null) return 'none';
  if (gap <= -DRIFT_SEMITONES) return 'off';
  const abs = Math.abs(gap);
  if (abs <= ON_SEMITONES) return 'on';
  if (abs <= DRIFT_SEMITONES) return 'drift';
  return 'off';
}

export function deviationColor(kind) {
  if (kind === 'on') return '#3dbe7a';
  if (kind === 'drift') return '#e2a84a';
  if (kind === 'off') return '#e24b4b';
  return '#8d8a84';
}

/** Last finite reading at or before time. Missing stays null, never zero. */
export function holdValue(points, time, key) {
  let last = null;
  const list = Array.isArray(points) ? points : [];
  for (let i = 0; i < list.length; i++) {
    const point = list[i];
    if (!point || !(point.t <= time)) break;
    if (Number.isFinite(point[key])) last = point[key];
  }
  return last;
}

function median3(values) {
  const finite = values.filter(Number.isFinite);
  if (!finite.length) return null;
  finite.sort((a, b) => a - b);
  return finite[Math.floor(finite.length / 2)];
}

/** Short median smooth. Gaps are not filled with zero. */
export function smoothContour(points, key, radius = 1) {
  const list = Array.isArray(points) ? points : [];
  return list.map((point, index) => {
    if (!Number.isFinite(point?.[key])) return { ...point };
    const window = [];
    for (let i = index - radius; i <= index + radius; i++) {
      if (list[i] && Number.isFinite(list[i][key])) window.push(list[i][key]);
    }
    const value = median3(window);
    return value == null ? { ...point } : { ...point, [key]: value };
  });
}

/**
 * June's F2 relative to Aurora at the same time, in semitones.
 * Positive is brighter than the clip. Null if either side is missing.
 */
export function normalizeResonance(liveF2, targetF2) {
  return semitoneGap(liveF2, targetF2);
}

function frameF2(frame) {
  if (Number.isFinite(frame?.f2Local)) return frame.f2Local;
  return Number.isFinite(frame?.f2) ? frame.f2 : NaN;
}

/** Aurora (or any clip) pitch and resonance contours. F2 is smoothed vowel formant. */
export function extractContours(samples, sampleRate = SAMPLE_RATE) {
  const input = samples instanceof Float32Array ? samples : Float32Array.from(samples || []);
  if (!input.length) return { pitch: [], resonance: [], duration: 0 };
  const pcm = sampleRate === SAMPLE_RATE ? input : resampleLinear(input, sampleRate, SAMPLE_RATE);
  const { frames } = analyzePcm(pcm, SAMPLE_RATE, { octave: true });
  const pitch = [];
  const resonance = [];
  for (const frame of frames) {
    if (!(frame.t >= 0)) continue;
    if (frame.voiced && Number.isFinite(frame.hz)) pitch.push({ t: frame.t, hz: frame.hz });
    const f2 = frameF2(frame);
    if (frame.voiced && frame.vowel && Number.isFinite(f2)) {
      resonance.push({
        t: frame.t,
        f2,
        h1h2: Number.isFinite(frame.h1h2) ? frame.h1h2 : null,
        tilt: Number.isFinite(frame.tilt) ? frame.tilt : null
      });
    }
  }
  const duration = frames.length ? frames[frames.length - 1].t : (pcm.length / SAMPLE_RATE);
  return { pitch, resonance: smoothContour(resonance, 'f2', 2), duration };
}

/** One live hop. Formants are optional so a cheap pitch frame can hold the last F2. */
export function readLiveHop(samples, sampleRate, previous = {}) {
  const input = samples instanceof Float32Array ? samples : Float32Array.from(samples || []);
  const held = {
    hz: Number.isFinite(previous.hz) ? previous.hz : null,
    f2: Number.isFinite(previous.f2) ? previous.f2 : null,
    h1h2: Number.isFinite(previous.h1h2) ? previous.h1h2 : null
  };
  if (input.length < 64) return { ...held, voiced: false, held: true };
  const filtered = highpass(input, sampleRate, 85);
  const pitch = estimatePitch(filtered, sampleRate);
  const voiced = Number.isFinite(pitch.hz) && pitch.confidence >= 0.42;
  if (!voiced) return { hz: null, f2: held.f2, h1h2: held.h1h2, voiced: false, held: true };
  let f2 = held.f2;
  let h1h2 = held.h1h2;
  let heldFormant = true;
  if (previous.measureFormant !== false) {
    const pcm = sampleRate === SAMPLE_RATE ? filtered : resampleLinear(filtered, sampleRate, SAMPLE_RATE);
    const summaryFrames = analyzePcm(pcm, SAMPLE_RATE, { octave: false, formants: 'voiced' }).frames;
    const vowel = [...summaryFrames].reverse().find(frame => frame.vowel && Number.isFinite(frameF2(frame)));
    const voicedFrame = vowel || [...summaryFrames].reverse().find(frame => frame.voiced && Number.isFinite(frameF2(frame)));
    if (voicedFrame) {
      f2 = frameF2(voicedFrame);
      heldFormant = false;
    }
    const weighted = [...summaryFrames].reverse().find(frame => frame.voiced && Number.isFinite(frame.h1h2));
    if (weighted) h1h2 = weighted.h1h2;
  }
  return { hz: pitch.hz, f2, h1h2, voiced: true, held: heldFormant };
}

export function weightThickness(h1h2) {
  if (!Number.isFinite(h1h2)) return 3;
  const heavy = Math.max(0, Math.min(1, (-2 - h1h2) / 10));
  return 2.5 + heavy * 5;
}

const contourCache = new Map();

export function cacheContour(key, contour) {
  if (key && contour) contourCache.set(key, contour);
  return contour;
}

export function cachedContour(key) {
  return contourCache.get(key) || null;
}

export function clearContourCache() {
  contourCache.clear();
}

/**
 * Fixed playhead. Target time increases to the left of "now" once she has started.
 * liveOnset is the first voiced moment after the model finished.
 */
export function laneTime(clipT, { elapsed = 0, clipOnset = 0 } = {}) {
  return (clipT - clipOnset) - elapsed;
}

export function createPitchLane(canvas, { floorHz = 160 } = {}) {
  let enabled = false;
  let raf = 0;
  let target = null;
  let live = [];
  let liveOnset = null;
  let held = { f2: null, h1h2: null };
  const ring = [];
  let ringSamples = 0;
  const maxRing = 16000;
  // 160 ms at 16 kHz. A formant frame is 1024 samples, so 80 ms is only one frame and
  // real speech often fails it. Never under 60 ms.
  const formantHop = Math.round(SAMPLE_RATE * 0.16);

  function stop() {
    enabled = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (canvas) canvas.hidden = true;
  }

  function setEnabled(on) {
    enabled = Boolean(on);
    if (!enabled) stop();
    else if (canvas) {
      canvas.hidden = false;
      schedule();
    }
    return enabled;
  }

  function setTarget(contour) {
    target = contour || null;
    live = [];
    liveOnset = null;
  }

  function pushSamples(samples, sampleRate) {
    if (!enabled || !samples?.length) return;
    const pcm = sampleRate === SAMPLE_RATE ? samples : resampleLinear(samples, sampleRate, SAMPLE_RATE);
    ring.push(pcm);
    ringSamples += pcm.length;
    while (ringSamples > maxRing && ring.length > 1) ringSamples -= ring.shift().length;
    schedule();
  }

  function takeHop() {
    if (ringSamples < formantHop) return null;
    const parts = [];
    let need = formantHop;
    while (need > 0 && ring.length) {
      const head = ring[0];
      if (head.length <= need) {
        parts.push(ring.shift());
        ringSamples -= head.length;
        need -= head.length;
      } else {
        parts.push(head.subarray(0, need));
        ring[0] = head.subarray(need);
        ringSamples -= need;
        need = 0;
      }
    }
    const hop = new Float32Array(formantHop - need);
    let offset = 0;
    for (const part of parts) {
      hop.set(part, offset);
      offset += part.length;
    }
    return hop;
  }

  function drain(now) {
    try {
      const hop = takeHop();
      if (!hop || hop.length < formantHop) return;
      const reading = readLiveHop(hop, SAMPLE_RATE, { ...held, measureFormant: true });
      if (Number.isFinite(reading.f2)) held.f2 = reading.f2;
      if (Number.isFinite(reading.h1h2)) held.h1h2 = reading.h1h2;
      if (!reading.voiced) return;
      const t = now / 1000;
      if (liveOnset == null) liveOnset = t;
      live.push({ t: t - liveOnset, hz: reading.hz, f2: held.f2, h1h2: held.h1h2 });
      if (live.length > 900) live.splice(0, live.length - 900);
    } catch { /* a formant miss must not stop the microphone callback */ }
  }

  function schedule() {
    if (!enabled || raf || typeof requestAnimationFrame !== 'function') return;
    const tick = () => {
      raf = 0;
      if (!enabled) return;
      drain(typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now());
      paint();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  function paint() {
    if (!canvas || !enabled) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const cssW = canvas.clientWidth || 320;
    const cssH = canvas.clientHeight || 180;
    const dpr = Math.min(2, globalThis.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(cssW * dpr));
    const h = Math.max(1, Math.round(cssH * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    paintLanes(ctx, w, h, { target, live, floorHz });
  }

  return {
    setEnabled,
    setTarget,
    pushSamples,
    stop,
    paint,
    drain,
    isEnabled: () => enabled,
    livePoints: () => live.slice(),
    queuedSamples: () => ringSamples
  };
}

export function paintLanes(ctx, width, height, { target, live = [], floorHz = 160 } = {}) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#14120f';
  ctx.fillRect(0, 0, width, height);
  const gap = Math.round(height * 0.04);
  const label = Math.round(height * 0.08);
  const laneH = Math.floor((height - gap - label * 2) / 2);
  drawPitchLane(ctx, 0, label, width, laneH, target, live, floorHz);
  drawResonanceLane(ctx, 0, label + laneH + gap + label, width, laneH, target, live);
  ctx.fillStyle = '#f6f1e8';
  ctx.font = `${Math.max(12, Math.round(width * 0.035))}px sans-serif`;
  ctx.fillText('Pitch', 12, Math.max(16, label - 4));
  ctx.fillText('Resonance', 12, label + laneH + gap + Math.max(16, label - 4));
}

function elapsedOf(live) {
  return live.length ? live[live.length - 1].t : 0;
}

/** Drop leading unvoiced or off-pitch frames so the trace does not spike at the start. */
export function trimPitchLead(points) {
  const list = Array.isArray(points) ? points : [];
  let start = 0;
  while (start < list.length && !(Number.isFinite(list[start]?.hz) && list[start].hz > 0)) start += 1;
  const rest = list.slice(start);
  const voiced = rest.filter(point => Number.isFinite(point?.hz) && point.hz > 0);
  if (voiced.length < 4) return rest;
  const body = voiced.slice(1).map(point => point.hz).sort((a, b) => a - b);
  const mid = body[Math.floor(body.length / 2)];
  let cut = 0;
  while (cut < rest.length - 2) {
    const hz = rest[cut]?.hz;
    if (!(Number.isFinite(hz) && hz > 0)) {
      cut += 1;
      continue;
    }
    if (Math.abs(12 * Math.log2(hz / mid)) <= 3) break;
    cut += 1;
  }
  return rest.slice(cut);
}

/** Keep a lane label inside the canvas. A fixed inset clips "bright" to "brig" on a short lane. */
export function fittedLabelX(width, textWidth, pad = 8) {
  const room = Number(width) || 0;
  const text = Number(textWidth) || 0;
  return Math.max(pad, room - text - pad);
}

function drawPitchLane(ctx, x, y, w, h, target, live, floorHz) {
  ctx.fillStyle = '#1c1a16';
  ctx.fillRect(x, y, w, h);
  const pitch = trimPitchLead(target?.pitch || []);
  const livePitch = trimPitchLead(live || []);
  const hz = pitch.map(point => point.hz).filter(Number.isFinite);
  for (const point of livePitch) if (Number.isFinite(point.hz)) hz.push(point.hz);
  if (Number.isFinite(floorHz)) hz.push(floorHz);
  let lo = hz.length ? Math.min(...hz) : 120;
  let hi = hz.length ? Math.max(...hz) : 240;
  if (hi - lo < 40) {
    lo -= 20;
    hi += 20;
  }
  const onset = pitch.length ? pitch[0].t : 0;
  const elapsed = elapsedOf(live);
  const px = w / 4.5;
  const playhead = w * 0.28;
  const xAt = t => playhead + laneTime(t, { elapsed, clipOnset: onset }) * px;
  const yAt = value => y + h - ((value - lo) / (hi - lo || 1)) * (h - 8) - 4;
  if (Number.isFinite(floorHz)) {
    ctx.strokeStyle = '#e24b4b';
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.moveTo(0, yAt(floorHz));
    ctx.lineTo(w, yAt(floorHz));
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  strokeSeries(ctx, pitch, point => xAt(point.t), point => yAt(point.hz), '#d7ece3', 3);
  strokeLive(ctx, livePitch, point => xAt(onset + point.t), point => yAt(point.hz), (point, index) => {
    const targetHz = holdValue(pitch, onset + point.t, 'hz');
    return deviationColor(pitchDeviation(point.hz, targetHz, floorHz));
  }, point => weightThickness(point.h1h2));
  ctx.strokeStyle = '#f6f1e8';
  ctx.globalAlpha = 0.35;
  ctx.beginPath();
  ctx.moveTo(playhead, y);
  ctx.lineTo(playhead, y + h);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

function drawResonanceLane(ctx, x, y, w, h, target, live) {
  const gradient = ctx.createLinearGradient(0, y + h, 0, y);
  gradient.addColorStop(0, '#2a2118');
  gradient.addColorStop(1, '#24352c');
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, w, h);
  const resonance = target?.resonance || [];
  const onset = resonance.length ? resonance[0].t : (target?.pitch?.[0]?.t || 0);
  const elapsed = elapsedOf(live);
  const px = w / 4.5;
  const playhead = w * 0.28;
  const xAt = t => playhead + laneTime(t, { elapsed, clipOnset: onset }) * px;
  const yAt = f2 => resonanceLaneY(f2, y, h);
  strokeSeries(ctx, resonance, point => xAt(point.t), point => yAt(point.f2), '#d7ece3', 2);
  ctx.fillStyle = '#c9c0b4';
  ctx.font = `${Math.min(13, Math.max(11, Math.round(Math.min(w, h * 4) * 0.028)))}px sans-serif`;
  ctx.fillText('dark', 8, y + h - 6);
  const bright = 'bright';
  ctx.fillText(bright, x + fittedLabelX(w, ctx.measureText(bright).width), y + 16);
  strokeLive(ctx, live, point => xAt(onset + point.t), point => {
    return resonanceLaneY(point.f2, y, h);
  }, point => {
    const targetF2 = holdValue(resonance, onset + point.t, 'f2');
    return deviationColor(resonanceDeviation(point.f2, targetF2, { h1h2: point.h1h2 }));
  }, point => weightThickness(point.h1h2));
}

function strokeSeries(ctx, points, xOf, yOf, color, width) {
  ctx.beginPath();
  let started = false;
  for (const point of points) {
    const x = xOf(point);
    const y = yOf(point);
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    if (!started) {
      ctx.moveTo(x, y);
      started = true;
    } else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function strokeLive(ctx, points, xOf, yOf, colorOf, widthOf) {
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const x1 = xOf(a);
    const y1 = yOf(a);
    const x2 = xOf(b);
    const y2 = yOf(b);
    if (![x1, y1, x2, y2].every(Number.isFinite)) continue;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = colorOf(b, i);
    ctx.lineWidth = widthOf(b);
    ctx.stroke();
  }
}
