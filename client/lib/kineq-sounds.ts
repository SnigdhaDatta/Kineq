"use client";

export type KineqSoundKind =
  | "pop"
  | "tap"
  | "bubble"
  | "chime"
  | "toggle"
  | "kitty"
  | "kitty-meow"
  | "kitty-purr"
  | "lamp"
  | "lamp-on"
  | "lamp-off"
  | "folder"
  | "folder-open"
  | "folder-close"
  | "window"
  | "window-on"
  | "window-off"
  | "laptop"
  | "plant"
  | "tea"
  | "note"
  | "letter-0"
  | "letter-1"
  | "letter-2"
  | "letter-3"
  | "letter-4"
  | "none";

const SOUND_STORAGE_KEY = "kineq_sound_enabled";
const PENTATONIC_FREQS = [523.25, 587.33, 659.25, 783.99, 880.0]; // C5 D5 E5 G5 A5
const POP_PITCH_STEPS = [1.0, 1.06, 1.12, 0.96, 1.08];

const CLIP_URLS = {
  catMeow: "/sounds/cat-meow.ogg",
  catPurr: "/sounds/cat-purr.ogg",
  lampSwitch: "/sounds/lamp-switch.ogg",
  deskFolder: "/sounds/desk-folder.ogg",
  keyboard: "/sounds/keyboard.ogg",
  crickets: "/sounds/crickets.ogg",
  midnightNight: "/sounds/midnight-night.ogg",
} as const;

let popStepIndex = 0;

interface KineqAudioState {
  ctx: AudioContext;
  out: GainNode;
}

interface ClipEntry {
  audio: HTMLAudioElement;
  stopTimer?: number;
  fadeTimer?: number;
}

declare global {
  interface Window {
    __kineqAudioState?: KineqAudioState;
    __kineqClipCache?: Record<string, ClipEntry>;
    webkitAudioContext?: typeof AudioContext;
  }
}

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    return raw === null ? true : raw === "true";
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
    window.dispatchEvent(
      new CustomEvent("kineqSoundChanged", { detail: enabled }),
    );
  } catch {
    // Ignore storage quota errors
  }
}

function getClipCache(): Record<string, ClipEntry> {
  if (!window.__kineqClipCache) {
    window.__kineqClipCache = {};
  }
  return window.__kineqClipCache;
}

function getOrCreateClip(url: string): ClipEntry {
  const cache = getClipCache();
  if (cache[url]) return cache[url];

  const audio = new Audio(url);
  audio.preload = "auto";
  const entry: ClipEntry = { audio };
  cache[url] = entry;
  return entry;
}

function getOrCreateAudioState(): KineqAudioState | null {
  if (typeof window === "undefined") return null;

  const existing = window.__kineqAudioState;
  if (existing && existing.ctx.state !== "closed") {
    return existing;
  }

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  try {
    const ctx = new AudioCtx();
    const out = ctx.createGain();
    out.gain.value = 0.92;
    out.connect(ctx.destination);

    const state: KineqAudioState = { ctx, out };
    window.__kineqAudioState = state;
    return state;
  } catch {
    return null;
  }
}

/**
 * Warm up AudioContext and small foley clips inside pointerdown/touchstart/keydown
 * so subsequent clicks play instantaneously.
 */
export function unlockKineqAudio(): void {
  const state = getOrCreateAudioState();
  if (state && state.ctx.state === "suspended") {
    state.ctx.resume().catch(() => {});
  }
  if (typeof window !== "undefined") {
    getOrCreateClip(CLIP_URLS.catMeow);
    getOrCreateClip(CLIP_URLS.catPurr);
    getOrCreateClip(CLIP_URLS.lampSwitch);
    getOrCreateClip(CLIP_URLS.deskFolder);
    getOrCreateClip(CLIP_URLS.crickets);
    getOrCreateClip(CLIP_URLS.midnightNight);
  }
}

function stopRealClip(url: string) {
  if (typeof window === "undefined") return;
  const cache = getClipCache();
  const entry = cache[url];
  if (!entry) return;
  if (entry.fadeTimer) window.clearInterval(entry.fadeTimer);
  if (entry.stopTimer) window.clearTimeout(entry.stopTimer);
  entry.audio.pause();
  entry.audio.currentTime = 0;
}

function playRealClip(
  url: string,
  {
    volume = 0.72,
    maxMs,
    startAtSec = 0,
    playbackRate = 1,
    fallback,
  }: {
    volume?: number;
    maxMs?: number;
    startAtSec?: number;
    playbackRate?: number;
    fallback: KineqSoundKind;
  },
) {
  if (typeof window === "undefined") return;
  try {
    const entry = getOrCreateClip(url);
    const { audio } = entry;

    if (entry.fadeTimer) window.clearInterval(entry.fadeTimer);
    if (entry.stopTimer) window.clearTimeout(entry.stopTimer);

    audio.pause();
    const safeStart =
      startAtSec > 0 && Number.isFinite(audio.duration) && audio.duration > 1
        ? Math.min(startAtSec, Math.max(0, audio.duration - 0.6))
        : 0;
    audio.currentTime = safeStart;
    audio.playbackRate = playbackRate;
    audio.volume = Math.max(0, Math.min(1, volume));

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        playSynthOnly(fallback);
      });
    }

    if (maxMs && maxMs > 200) {
      const fadeStart = Math.max(120, maxMs - 220);
      entry.stopTimer = window.setTimeout(() => {
        const startVol = audio.volume;
        const steps = 8;
        let step = 0;
        entry.fadeTimer = window.setInterval(() => {
          step += 1;
          audio.volume = Math.max(0, startVol * (1 - step / steps));
          if (step >= steps) {
            if (entry.fadeTimer) window.clearInterval(entry.fadeTimer);
            audio.pause();
            audio.currentTime = 0;
            audio.volume = volume;
          }
        }, 25);
      }, fadeStart);
    }
  } catch {
    playSynthOnly(fallback);
  }
}

function playTone(
  ctx: AudioContext,
  out: AudioNode,
  {
    type = "sine",
    freqStart,
    freqEnd,
    duration,
    gainPeak,
    delay = 0,
    filterCutoff = 4200,
    filterType = "lowpass",
    filterQ = 0.7,
  }: {
    type?: OscillatorType;
    freqStart: number;
    freqEnd: number;
    duration: number;
    gainPeak: number;
    delay?: number;
    filterCutoff?: number;
    filterType?: BiquadFilterType;
    filterQ?: number;
  },
) {
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(Math.max(20, freqStart), start);
  osc.frequency.exponentialRampToValueAtTime(
    Math.max(20, freqEnd),
    start + duration,
  );

  filter.type = filterType;
  filter.frequency.setValueAtTime(filterCutoff, start);
  filter.Q.value = filterQ;

  const attackEnd = start + Math.min(0.012, duration * 0.25);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(gainPeak, attackEnd);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(out);

  osc.start(start);
  osc.stop(start + duration + 0.025);
}

function playSoftNoiseBurst(
  ctx: AudioContext,
  out: AudioNode,
  {
    duration,
    gainPeak,
    centerFreq,
    endFreq,
    delay = 0,
    q = 1.4,
  }: {
    duration: number;
    gainPeak: number;
    centerFreq: number;
    endFreq: number;
    delay?: number;
    q?: number;
  },
) {
  const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const start = ctx.currentTime + delay;
  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = q;
  filter.frequency.setValueAtTime(centerFreq, start);
  filter.frequency.exponentialRampToValueAtTime(endFreq, start + duration);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(
    gainPeak,
    start + Math.min(0.015, duration * 0.2),
  );
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(out);

  source.start(start);
  source.stop(start + duration + 0.025);
}

function playCatMeowSynth(ctx: AudioContext, out: AudioNode) {
  const now = ctx.currentTime;
  const dur = 0.36;

  const saw = ctx.createOscillator();
  const formant = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  saw.type = "sawtooth";
  saw.frequency.setValueAtTime(420, now);
  saw.frequency.exponentialRampToValueAtTime(700, now + 0.13);
  saw.frequency.exponentialRampToValueAtTime(430, now + dur);

  formant.type = "bandpass";
  formant.Q.value = 2.0;
  formant.frequency.setValueAtTime(840, now);
  formant.frequency.exponentialRampToValueAtTime(1620, now + 0.12);
  formant.frequency.exponentialRampToValueAtTime(680, now + dur);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.42, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  saw.connect(formant);
  formant.connect(gain);
  gain.connect(out);

  saw.start(now);
  saw.stop(now + dur + 0.03);
}

function playCatPurrSynth(ctx: AudioContext, out: AudioNode) {
  const now = ctx.currentTime;
  const dur = 0.9;

  const osc = ctx.createOscillator();
  const lfo = ctx.createOscillator();
  const lfoDepth = ctx.createGain();
  const modGain = ctx.createGain();
  const lowpass = ctx.createBiquadFilter();
  const env = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(125, now);

  lfo.type = "sine";
  lfo.frequency.setValueAtTime(25, now);
  lfoDepth.gain.setValueAtTime(0.48, now);
  modGain.gain.setValueAtTime(0.52, now);
  lfo.connect(lfoDepth);
  lfoDepth.connect(modGain.gain);

  lowpass.type = "lowpass";
  lowpass.frequency.setValueAtTime(680, now);

  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(0.4, now + 0.14);
  env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  osc.connect(lowpass);
  lowpass.connect(modGain);
  modGain.connect(env);
  env.connect(out);

  lfo.start(now);
  osc.start(now);
  lfo.stop(now + dur + 0.03);
  osc.stop(now + dur + 0.03);
}

function dispatchSynth(kind: KineqSoundKind, ctx: AudioContext, out: GainNode) {
  if (kind.startsWith("letter-")) {
    const idx = Number(kind.split("-")[1]) || 0;
    const base = PENTATONIC_FREQS[idx % PENTATONIC_FREQS.length];
    playTone(ctx, out, {
      type: "triangle",
      freqStart: base,
      freqEnd: base * 1.005,
      duration: 0.3,
      gainPeak: 0.34,
      filterCutoff: 4200,
    });
    playTone(ctx, out, {
      type: "sine",
      freqStart: base * 2,
      freqEnd: base * 2,
      duration: 0.18,
      gainPeak: 0.14,
      filterCutoff: 5000,
    });
    return;
  }

  switch (kind) {
    case "pop": {
      const mult = POP_PITCH_STEPS[popStepIndex % POP_PITCH_STEPS.length];
      popStepIndex += 1;
      playTone(ctx, out, {
        type: "sine",
        freqStart: 400 * mult,
        freqEnd: 780 * mult,
        duration: 0.068,
        gainPeak: 0.28,
        filterCutoff: 3400,
      });
      playTone(ctx, out, {
        type: "triangle",
        freqStart: 640 * mult,
        freqEnd: 310 * mult,
        duration: 0.055,
        gainPeak: 0.14,
        delay: 0.016,
        filterCutoff: 2600,
      });
      break;
    }
    case "tap": {
      playTone(ctx, out, {
        type: "triangle",
        freqStart: 500,
        freqEnd: 175,
        duration: 0.048,
        gainPeak: 0.22,
        filterCutoff: 2600,
      });
      break;
    }
    case "bubble": {
      playTone(ctx, out, {
        type: "sine",
        freqStart: 280,
        freqEnd: 820,
        duration: 0.095,
        gainPeak: 0.3,
        filterCutoff: 3600,
      });
      break;
    }
    case "chime": {
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        playTone(ctx, out, {
          type: "triangle",
          freqStart: freq,
          freqEnd: freq * 1.004,
          duration: 0.26,
          gainPeak: 0.26,
          delay: i * 0.052,
          filterCutoff: 4200,
        });
      });
      break;
    }
    case "toggle": {
      playTone(ctx, out, {
        type: "sine",
        freqStart: 360,
        freqEnd: 680,
        duration: 0.085,
        gainPeak: 0.28,
        filterCutoff: 3200,
      });
      break;
    }
    case "kitty":
    case "kitty-meow": {
      playCatMeowSynth(ctx, out);
      break;
    }
    case "kitty-purr": {
      playCatPurrSynth(ctx, out);
      break;
    }
    case "lamp":
    case "lamp-on": {
      playTone(ctx, out, {
        type: "triangle",
        freqStart: 1120,
        freqEnd: 460,
        duration: 0.036,
        gainPeak: 0.28,
        filterCutoff: 3600,
      });
      playTone(ctx, out, {
        type: "sine",
        freqStart: 440,
        freqEnd: 700,
        duration: 0.095,
        gainPeak: 0.24,
        delay: 0.034,
        filterCutoff: 3200,
      });
      break;
    }
    case "lamp-off": {
      playTone(ctx, out, {
        type: "triangle",
        freqStart: 820,
        freqEnd: 270,
        duration: 0.04,
        gainPeak: 0.28,
        filterCutoff: 2800,
      });
      playTone(ctx, out, {
        type: "sine",
        freqStart: 380,
        freqEnd: 200,
        duration: 0.095,
        gainPeak: 0.24,
        delay: 0.036,
        filterCutoff: 2200,
      });
      break;
    }
    case "folder":
    case "folder-open": {
      playSoftNoiseBurst(ctx, out, {
        duration: 0.15,
        gainPeak: 0.28,
        centerFreq: 1000,
        endFreq: 2900,
        q: 1.2,
      });
      playTone(ctx, out, {
        type: "triangle",
        freqStart: 290,
        freqEnd: 580,
        duration: 0.09,
        gainPeak: 0.26,
        delay: 0.025,
        filterCutoff: 2800,
      });
      break;
    }
    case "folder-close": {
      playSoftNoiseBurst(ctx, out, {
        duration: 0.12,
        gainPeak: 0.26,
        centerFreq: 2400,
        endFreq: 760,
        q: 1.3,
      });
      playTone(ctx, out, {
        type: "triangle",
        freqStart: 440,
        freqEnd: 190,
        duration: 0.08,
        gainPeak: 0.26,
        delay: 0.02,
        filterCutoff: 2200,
      });
      break;
    }
    case "window":
    case "window-on": {
      [783.99, 987.77, 1174.66, 1567.98].forEach((freq, i) => {
        playTone(ctx, out, {
          type: "sine",
          freqStart: freq,
          freqEnd: freq,
          duration: 0.28,
          gainPeak: 0.24,
          delay: i * 0.055,
          filterCutoff: 4800,
        });
      });
      // Soft evening cricket chirps under aurora sparkle
      [0.24, 0.29, 0.34, 0.64, 0.69, 0.74].forEach((d) => {
        playTone(ctx, out, {
          type: "sine",
          freqStart: 4050,
          freqEnd: 3900,
          duration: 0.032,
          gainPeak: 0.14,
          delay: d,
          filterCutoff: 5400,
        });
      });
      break;
    }
    case "window-off": {
      // Quiet midnight: cozy night breeze + crisp cricket trills + soft owl hoot
      playSoftNoiseBurst(ctx, out, {
        duration: 1.0,
        gainPeak: 0.14,
        centerFreq: 340,
        endFreq: 560,
        delay: 0.02,
        q: 0.85,
      });
      [0.06, 0.11, 0.16, 0.42, 0.47, 0.52, 0.82, 0.87, 0.92].forEach((d) => {
        playTone(ctx, out, {
          type: "sine",
          freqStart: 4180,
          freqEnd: 3980,
          duration: 0.034,
          gainPeak: 0.2,
          delay: d,
          filterCutoff: 5500,
        });
      });
      // Soft distant owl ("hoo... hooo")
      playTone(ctx, out, {
        type: "sine",
        freqStart: 395,
        freqEnd: 365,
        duration: 0.18,
        gainPeak: 0.32,
        delay: 0.14,
        filterCutoff: 1100,
      });
      playTone(ctx, out, {
        type: "sine",
        freqStart: 375,
        freqEnd: 335,
        duration: 0.42,
        gainPeak: 0.34,
        delay: 0.46,
        filterCutoff: 1050,
      });
      break;
    }
    case "laptop": {
      playSoftNoiseBurst(ctx, out, {
        duration: 0.03,
        gainPeak: 0.24,
        centerFreq: 2100,
        endFreq: 950,
        q: 1.6,
      });
      playTone(ctx, out, {
        type: "triangle",
        freqStart: 250,
        freqEnd: 105,
        duration: 0.045,
        gainPeak: 0.26,
        filterCutoff: 1900,
      });
      playTone(ctx, out, {
        type: "sine",
        freqStart: 660,
        freqEnd: 960,
        duration: 0.095,
        gainPeak: 0.24,
        delay: 0.04,
        filterCutoff: 3600,
      });
      break;
    }
    case "plant": {
      playSoftNoiseBurst(ctx, out, {
        duration: 0.12,
        gainPeak: 0.25,
        centerFreq: 1400,
        endFreq: 3200,
        q: 1.1,
      });
      playTone(ctx, out, {
        type: "sine",
        freqStart: 760,
        freqEnd: 1220,
        duration: 0.13,
        gainPeak: 0.24,
        delay: 0.03,
        filterCutoff: 4000,
      });
      break;
    }
    case "tea": {
      playTone(ctx, out, {
        type: "sine",
        freqStart: 2150,
        freqEnd: 2110,
        duration: 0.15,
        gainPeak: 0.2,
        filterCutoff: 4800,
      });
      playTone(ctx, out, {
        type: "sine",
        freqStart: 320,
        freqEnd: 650,
        duration: 0.08,
        gainPeak: 0.26,
        delay: 0.045,
        filterCutoff: 2800,
      });
      playTone(ctx, out, {
        type: "sine",
        freqStart: 440,
        freqEnd: 820,
        duration: 0.085,
        gainPeak: 0.25,
        delay: 0.12,
        filterCutoff: 3000,
      });
      break;
    }
    case "note": {
      playTone(ctx, out, {
        type: "triangle",
        freqStart: 720,
        freqEnd: 270,
        duration: 0.05,
        gainPeak: 0.26,
        filterCutoff: 2900,
      });
      playSoftNoiseBurst(ctx, out, {
        duration: 0.1,
        gainPeak: 0.26,
        centerFreq: 1750,
        endFreq: 3400,
        delay: 0.025,
        q: 1.3,
      });
      break;
    }
  }
}

function playSynthOnly(kind: KineqSoundKind) {
  const state = getOrCreateAudioState();
  if (!state) return;

  const { ctx, out } = state;
  if (ctx.state === "running") {
    dispatchSynth(kind, ctx, out);
    return;
  }

  ctx
    .resume()
    .then(() => {
      if (ctx.state === "running") {
        dispatchSynth(kind, ctx, out);
      }
    })
    .catch(() => {});
}

export function playKineqSound(
  kind: KineqSoundKind = "pop",
  force = false,
): void {
  if (kind === "none") return;
  if (!force && !isSoundEnabled()) return;

  switch (kind) {
    case "kitty":
    case "kitty-meow":
      playRealClip(CLIP_URLS.catMeow, {
        volume: 0.78,
        maxMs: 1200,
        fallback: "kitty-meow",
      });
      return;
    case "kitty-purr":
      playRealClip(CLIP_URLS.catPurr, {
        volume: 0.85,
        maxMs: 2200,
        fallback: "kitty-purr",
      });
      return;
    case "lamp":
    case "lamp-on":
      playRealClip(CLIP_URLS.lampSwitch, {
        volume: 0.75,
        maxMs: 850,
        playbackRate: 1.08,
        fallback: "lamp-on",
      });
      return;
    case "lamp-off":
      playRealClip(CLIP_URLS.lampSwitch, {
        volume: 0.72,
        maxMs: 850,
        playbackRate: 0.94,
        fallback: "lamp-off",
      });
      return;
    case "folder":
    case "folder-open":
      playRealClip(CLIP_URLS.deskFolder, {
        volume: 0.75,
        maxMs: 950,
        playbackRate: 1.06,
        fallback: "folder-open",
      });
      return;
    case "folder-close":
      playRealClip(CLIP_URLS.deskFolder, {
        volume: 0.7,
        maxMs: 850,
        playbackRate: 0.92,
        fallback: "folder-close",
      });
      return;
    case "laptop":
      playRealClip(CLIP_URLS.keyboard, {
        volume: 0.75,
        maxMs: 850,
        fallback: "laptop",
      });
      return;
    case "window":
    case "window-on":
      stopRealClip(CLIP_URLS.midnightNight);
      playSynthOnly("window-on");
      playRealClip(CLIP_URLS.crickets, {
        volume: 0.95,
        startAtSec: 1.5,
        maxMs: 2400,
        fallback: "window-on",
      });
      return;
    case "window-off":
      stopRealClip(CLIP_URLS.crickets);
      playSynthOnly("window-off");
      playRealClip(CLIP_URLS.midnightNight, {
        volume: 1.0,
        startAtSec: 1.5,
        maxMs: 2800,
        fallback: "window-off",
      });
      return;
    case "pop":
      playSynthOnly("pop");
      return;
    default:
      playSynthOnly(kind);
  }
}
