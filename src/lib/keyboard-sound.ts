export type SoundPhase = "down" | "up";

export type SoundPackId = "sound-1" | "sound-2" | "sound-3";

export interface SoundPackConfig {
  id: SoundPackId;
  label: string;
  url: string;
}

export const SOUND_PACKS: readonly SoundPackConfig[] = [
  { id: "sound-1", label: "Sound 1", url: "/sounds/sound-1.mp3" },
  { id: "sound-2", label: "Sound 2", url: "/sounds/sound-2.mp3" },
  { id: "sound-3", label: "Sound 3", url: "/sounds/sound-3.mp3" },
];

export const DEFAULT_SOUND_URL = SOUND_PACKS[0].url;

interface SpriteSlice {
  offsetSec: number;
  durationSec: number;
  peak: number;
}

interface DecodedSoundAsset {
  buffer: AudioBuffer;
  slices: SpriteSlice[];
  bufferPeak: number;
  isFixedSprite: boolean;
}

const LARGE_KEYS = new Set([
  "Enter",
  "Backspace",
  "ShiftLeft",
  "ShiftRight",
  "CapsLock",
  "Tab",
]);

const MOD_KEYS = new Set([
  "Escape",
  "ControlLeft",
  "ControlRight",
  "AltLeft",
  "MetaLeft",
  "MetaRight",
  "Fn",
  "Delete",
  "Home",
  "End",
  "PageUp",
  "PageDown",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
]);

/**
 * Legacy fixed offsets for the bundled synthesized /sounds/sound.ogg sprite.
 */
function getLegacyOggSlice(code: string, phase: SoundPhase): SpriteSlice {
  if (code === "Space") {
    return phase === "down"
      ? { offsetSec: 0.4, durationSec: 0.14, peak: 1 }
      : { offsetSec: 0.6, durationSec: 0.11, peak: 1 };
  }
  if (LARGE_KEYS.has(code)) {
    return phase === "down"
      ? { offsetSec: 0.8, durationSec: 0.13, peak: 1 }
      : { offsetSec: 1.0, durationSec: 0.1, peak: 1 };
  }
  if (MOD_KEYS.has(code) || code.startsWith("F")) {
    return phase === "down"
      ? { offsetSec: 1.2, durationSec: 0.11, peak: 1 }
      : { offsetSec: 1.4, durationSec: 0.09, peak: 1 };
  }
  return phase === "down"
    ? { offsetSec: 0.0, durationSec: 0.11, peak: 1 }
    : { offsetSec: 0.2, durationSec: 0.09, peak: 1 };
}

/**
 * Automatically detects individual keystroke transients inside a continuous
 * mechanical keyboard recording so every key press plays a crisp, varied,
 * naturally bounded strike without clipping or mid-key cuts.
 */
function detectKeystrokeSlices(buffer: AudioBuffer): {
  slices: SpriteSlice[];
  bufferPeak: number;
} {
  const sampleRate = buffer.sampleRate;
  const totalSamples = buffer.length;
  const numChannels = buffer.numberOfChannels;

  if (totalSamples === 0 || numChannels === 0) {
    return { slices: [], bufferPeak: 0 };
  }

  // Mix channels into mono solely for onset energy detection (playback keeps stereo)
  const mono = new Float32Array(totalSamples);
  for (let ch = 0; ch < numChannels; ch++) {
    const data = buffer.getChannelData(ch);
    const weight = 1 / numChannels;
    for (let i = 0; i < totalSamples; i++) {
      mono[i] += data[i] * weight;
    }
  }

  // 2ms RMS frames
  const frameSamples = Math.max(1, Math.floor(sampleRate * 0.002));
  const frameCount = Math.floor(totalSamples / frameSamples);
  if (frameCount < 4) {
    return { slices: [], bufferPeak: 0 };
  }

  const rms = new Float32Array(frameCount);
  const framePeak = new Float32Array(frameCount);
  let maxRms = 0;
  let maxSamplePeak = 0;

  for (let f = 0; f < frameCount; f++) {
    const start = f * frameSamples;
    let sumSq = 0;
    let localPeak = 0;
    for (let i = 0; i < frameSamples; i++) {
      const s = mono[start + i];
      sumSq += s * s;
      const abs = Math.abs(s);
      if (abs > localPeak) localPeak = abs;
    }
    const r = Math.sqrt(sumSq / frameSamples);
    rms[f] = r;
    framePeak[f] = localPeak;
    if (r > maxRms) maxRms = r;
    if (localPeak > maxSamplePeak) maxSamplePeak = localPeak;
  }

  if (maxRms <= 0.0001) {
    return { slices: [], bufferPeak: 0 };
  }

  // Estimate noise floor from 20th percentile RMS
  const sortedRms = Array.from(rms).sort((a, b) => a - b);
  const noiseFloor = sortedRms[Math.floor(sortedRms.length * 0.2)] ?? 0;

  const absThreshold = Math.max(noiseFloor * 3.5, maxRms * 0.11);
  const jumpThreshold = Math.max(noiseFloor * 2.5, maxRms * 0.09);
  const minGapFrames = Math.max(1, Math.floor(0.065 / 0.002)); // 65ms cooldown
  const lookbackFrames = 8; // 16ms baseline window

  const onsetFrames: number[] = [];
  let lastOnsetFrame = -minGapFrames;

  for (let f = 1; f < frameCount; f++) {
    if (f - lastOnsetFrame < minGapFrames) continue;
    if (rms[f] < absThreshold) continue;

    // Compare against trailing local minimum to catch fast successive strikes
    let localMin = rms[f];
    const startLook = Math.max(0, f - lookbackFrames);
    for (let k = startLook; k < f; k++) {
      if (rms[k] < localMin) localMin = rms[k];
    }

    const jump = rms[f] - localMin;
    if (jump < jumpThreshold) continue;

    // Refine start by walking back slightly to just before the attack rise
    let refinedStart = f;
    let lowest = rms[f];
    for (let k = f - 1; k >= Math.max(0, f - 6); k--) {
      if (rms[k] <= lowest) {
        lowest = rms[k];
        refinedStart = k;
      } else {
        break;
      }
    }

    // Avoid overlapping with previous onset
    if (
      onsetFrames.length > 0 &&
      refinedStart <= onsetFrames[onsetFrames.length - 1] + 4
    ) {
      continue;
    }

    onsetFrames.push(refinedStart);
    lastOnsetFrame = f;
  }

  // Fallback: if no clean transients found, treat the whole buffer as one slice
  if (onsetFrames.length === 0) {
    const durationSec = Math.min(0.16, Math.max(0.05, buffer.duration));
    return {
      slices: [{ offsetSec: 0, durationSec, peak: maxSamplePeak }],
      bufferPeak: maxSamplePeak,
    };
  }

  const minDurSec = 0.045;
  const maxDurSec = 0.165;
  const slices: SpriteSlice[] = [];

  for (let i = 0; i < onsetFrames.length; i++) {
    const startFrame = onsetFrames[i];
    const nextStartFrame =
      i + 1 < onsetFrames.length ? onsetFrames[i + 1] - 2 : frameCount;

    // Find strike peak within first 24ms (12 frames)
    const peakWindowEnd = Math.min(
      nextStartFrame,
      startFrame + 12,
      frameCount
    );
    let strikePeak = 0;
    let strikePeakRms = 0;
    let peakFrame = startFrame;
    for (let f = startFrame; f < peakWindowEnd; f++) {
      if (framePeak[f] > strikePeak) strikePeak = framePeak[f];
      if (rms[f] > strikePeakRms) {
        strikePeakRms = rms[f];
        peakFrame = f;
      }
    }

    // Skip very faint background clicks
    if (strikePeak < maxSamplePeak * 0.14) continue;

    // Extend until decay reaches quiet tail or next strike begins
    const maxEndFrame = Math.min(
      nextStartFrame,
      startFrame + Math.floor(maxDurSec / 0.002),
      frameCount
    );
    const quietThreshold = Math.max(noiseFloor * 1.8, strikePeakRms * 0.065);
    let endFrame = maxEndFrame;
    let quietRun = 0;

    for (let f = peakFrame + 3; f < maxEndFrame; f++) {
      if (rms[f] < quietThreshold) {
        quietRun++;
        if (quietRun >= 2) {
          endFrame = f;
          break;
        }
      } else {
        quietRun = 0;
      }
    }

    const offsetSec = Math.max(0, startFrame * 0.002 - 0.001);
    const rawDuration = Math.max(minDurSec, endFrame * 0.002 - offsetSec);
    const durationSec = Math.min(
      maxDurSec,
      rawDuration,
      Math.max(0.02, buffer.duration - offsetSec)
    );

    if (durationSec >= 0.03) {
      slices.push({ offsetSec, durationSec, peak: strikePeak });
    }
  }

  return { slices, bufferPeak: maxSamplePeak };
}

function hashCode(code: string): number {
  let hash = 0;
  for (let i = 0; i < code.length; i++) {
    hash = (hash * 31 + code.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export class KeyboardSoundEngine {
  private ctx: AudioContext | null = null;
  private cache = new Map<string, DecodedSoundAsset>();
  private inFlight = new Map<string, Promise<void>>();
  private currentUrl: string | null = null;
  private pressCounter = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  async preload(soundUrl: string, makeActive = true): Promise<void> {
    if (typeof window === "undefined" || !soundUrl) return;
    if (makeActive) {
      this.currentUrl = soundUrl;
    }

    if (this.cache.has(soundUrl)) {
      return Promise.resolve();
    }

    const existing = this.inFlight.get(soundUrl);
    if (existing) {
      return existing;
    }

    const ctx = this.ensureContext();
    if (!ctx) return;

    const promise = (async () => {
      try {
        const res = await fetch(soundUrl);
        if (!res.ok) return;
        const arrayBuffer = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arrayBuffer);
        const isFixedSprite = soundUrl.toLowerCase().endsWith("sound.ogg");

        if (isFixedSprite) {
          this.cache.set(soundUrl, {
            buffer: decoded,
            slices: [],
            bufferPeak: 1,
            isFixedSprite: true,
          });
        } else {
          const { slices, bufferPeak } = detectKeystrokeSlices(decoded);
          this.cache.set(soundUrl, {
            buffer: decoded,
            slices,
            bufferPeak,
            isFixedSprite: false,
          });
        }
      } catch {
        // Fallback procedural synthesis handles playback cleanly if decode fails.
      } finally {
        this.inFlight.delete(soundUrl);
      }
    })();

    this.inFlight.set(soundUrl, promise);
    return promise;
  }

  /**
   * Warm up additional sound URLs quietly in the background without changing the active sound.
   */
  preloadAll(urls: readonly string[]): void {
    for (const url of urls) {
      if (!this.cache.has(url) && !this.inFlight.has(url)) {
        void this.preload(url, false);
      }
    }
  }

  setActiveUrl(soundUrl: string): void {
    this.currentUrl = soundUrl;
    if (!this.cache.has(soundUrl)) {
      void this.preload(soundUrl);
    }
  }

  play(code: string, phase: SoundPhase, volume = 1): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => undefined);
    }

    const asset = this.currentUrl ? this.cache.get(this.currentUrl) : undefined;
    if (asset) {
      if (asset.isFixedSprite) {
        this.playFixedSprite(ctx, asset.buffer, code, phase, volume);
        return;
      }
      if (asset.slices.length > 0) {
        this.playDetectedSlice(ctx, asset, code, phase, volume);
        return;
      }
    }

    // Procedural Web Audio mechanical switch fallback while loading or on error
    this.playProcedural(ctx, code, phase, volume);
  }

  private playFixedSprite(
    ctx: AudioContext,
    buffer: AudioBuffer,
    code: string,
    phase: SoundPhase,
    volume: number
  ): void {
    const { offsetSec, durationSec } = getLegacyOggSlice(code, phase);
    if (offsetSec >= buffer.duration) return;

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const gain = ctx.createGain();
    const hash = hashCode(code);
    source.playbackRate.value = 0.96 + ((hash % 9) - 4) * 0.012;
    gain.gain.value = (phase === "down" ? 0.65 : 0.42) * volume;
    source.connect(gain);
    gain.connect(ctx.destination);
    source.start(
      0,
      offsetSec,
      Math.min(durationSec, Math.max(0.02, buffer.duration - offsetSec))
    );
  }

  private playDetectedSlice(
    ctx: AudioContext,
    asset: DecodedSoundAsset,
    code: string,
    phase: SoundPhase,
    volume: number
  ): void {
    const { buffer, slices, bufferPeak } = asset;
    const hash = hashCode(code);

    // Cycle through genuine strikes for organic non-repetitive typing
    const counter = phase === "down" ? this.pressCounter++ : this.pressCounter;
    const slice = slices[(hash + counter) % slices.length];

    const isSpace = code === "Space";
    const isLarge = LARGE_KEYS.has(code);
    const isMod = MOD_KEYS.has(code) || code.startsWith("F");

    // Subtle pitch shaping per physical key size
    const jitter = ((hash % 7) - 3) * 0.01 + (Math.random() - 0.5) * 0.02;
    let rate = 1 + jitter;
    let baseGain = 0.88;

    if (isSpace) {
      rate = 0.86 + jitter * 0.6;
      baseGain = 0.98;
    } else if (isLarge) {
      rate = 0.92 + jitter * 0.7;
      baseGain = 0.92;
    } else if (isMod) {
      rate = 1.04 + jitter * 0.8;
      baseGain = 0.82;
    }

    let playDuration = slice.durationSec;
    if (phase === "up") {
      rate *= 1.16;
      baseGain *= 0.28;
      playDuration = Math.min(slice.durationSec * 0.52, 0.055);
    }

    // Normalize relative strike loudness so quiet and loud strikes balance naturally
    const normScale = clamp(
      bufferPeak / Math.max(slice.peak, bufferPeak * 0.28),
      0.72,
      1.65
    );
    const targetGain = clamp(baseGain * normScale * volume, 0.05, 1.35);

    const safeDuration = Math.min(
      playDuration,
      Math.max(0.025, buffer.duration - slice.offsetSec)
    );
    // Wall-clock play duration accounts for playbackRate scaling
    const audibleSec = Math.max(0.02, safeDuration / rate);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = rate;

    const gain = ctx.createGain();
    const now = ctx.currentTime;
    const attackSec = Math.min(0.0025, audibleSec * 0.15);
    const releaseStart = now + Math.max(attackSec, audibleSec * 0.65);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(targetGain, now + attackSec);
    gain.gain.setValueAtTime(targetGain, releaseStart);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + audibleSec);

    source.connect(gain);
    gain.connect(ctx.destination);
    source.start(now, slice.offsetSec, safeDuration);
    source.stop(now + audibleSec + 0.01);
  }

  private playProcedural(
    ctx: AudioContext,
    code: string,
    phase: SoundPhase,
    volume: number
  ): void {
    const now = ctx.currentTime;
    const isSpace = code === "Space";
    const isLarge = LARGE_KEYS.has(code);
    const baseFreq = isSpace
      ? phase === "down"
        ? 115
        : 165
      : isLarge
        ? phase === "down"
          ? 145
          : 210
        : phase === "down"
          ? 180
          : 260;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(baseFreq * 1.4, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.55, now + 0.045);

    gain.gain.setValueAtTime((phase === "down" ? 0.14 : 0.07) * volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  dispose(): void {
    if (this.ctx && this.ctx.state !== "closed") {
      void this.ctx.close().catch(() => undefined);
    }
    this.ctx = null;
    this.cache.clear();
    this.inFlight.clear();
  }
}
