/**
 * Sound effects and music, synthesized live with the Web Audio API: no audio files, nothing to license,
 * nothing extra to download. Muted by default (spec). Every cue also shows a short caption when captions
 * are on, and no game information is carried by sound alone. Playback never touches the simulation.
 */
import { getSettings, saveSettings, type AudioSettings } from './storage';

export type Cue =
  | 'tap' | 'select' | 'lock' | 'round' | 'vs' | 'reveal' | 'gain' | 'loss' | 'cash'
  | 'news' | 'alarm' | 'victory' | 'defeat' | 'unlock' | 'radio' | 'crowd' | 'tick' | 'buzzer';
export type Theme = 'lobby' | 'warroom' | 'pulse' | null;

const CAPTIONS: Record<Cue, string> = {
  tap: 'Click', select: 'Card snaps into place', lock: 'Whoosh and impact', round: 'Drum hit',
  vs: 'Arena boom', reveal: 'Rising swell and hit', gain: 'Rising chime', loss: 'Falling tones',
  cash: 'Coins', news: 'News sting', alarm: 'Warning pulse', victory: 'Victory fanfare',
  defeat: 'Low drone', unlock: 'Sparkle', radio: 'Radio blip', crowd: 'Crowd roars', tick: 'Clock tick', buzzer: 'Time-up buzzer',
};
const THEME_NAMES: Record<Exclude<Theme, null>, string> = { lobby: 'Arena theme', warroom: 'War room tension', pulse: 'Market pulse' };

export const DEFAULT_AUDIO: AudioSettings = { on: false, music: 60, sfx: 80, captions: true };
export function audioSettings(): AudioSettings { return { ...DEFAULT_AUDIO, ...(getSettings().audio ?? {}) }; }
export function saveAudio(patch: Partial<AudioSettings>): AudioSettings {
  const next = { ...audioSettings(), ...patch };
  saveSettings({ ...getSettings(), audio: next });
  applyAudio();
  window.dispatchEvent(new Event('bb-audio'));
  return next;
}

let ctx: AudioContext | null = null;
let master: GainNode, sfxBus: GainNode, musicBus: GainNode, verb: ConvolverNode, verbSend: GainNode;
let noise: AudioBuffer;

function ensure(): AudioContext | null {
  if (ctx) return ctx;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  // Gentle limiting keeps stacked cues from clipping.
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14; comp.ratio.value = 6;
  master.connect(comp).connect(ctx.destination);
  sfxBus = ctx.createGain(); sfxBus.connect(master);
  musicBus = ctx.createGain(); musicBus.connect(master);
  // Short synthetic room for an arena feel.
  verb = ctx.createConvolver();
  const len = Math.floor(ctx.sampleRate * 1.6), ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3; }
  verb.buffer = ir;
  verbSend = ctx.createGain(); verbSend.gain.value = 0.22;
  verbSend.connect(verb).connect(master);
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const nd = noise.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  applyAudio();
  return ctx;
}

function applyAudio() {
  if (!ctx) return;
  const a = audioSettings(), t = ctx.currentTime;
  master.gain.setTargetAtTime(a.on ? 0.9 : 0, t, 0.05);
  sfxBus.gain.setTargetAtTime((a.sfx / 100) * 0.9, t, 0.05);
  musicBus.gain.setTargetAtTime((a.music / 100) * 0.42, t, 0.3);
  if (a.on && ctx.state === 'suspended') void ctx.resume();
  if (a.on) startMusic(); else stopMusic();
}

/** Call from a user gesture (the sound toggle): browsers only start audio after one. */
export function unlockAudio() { ensure(); applyAudio(); }

/* ------------------------------------------------------------ building blocks */
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

function tone(dest: AudioNode, t: number, f: number, dur: number, { type = 'sine' as OscillatorType, vol = 0.3, attack = 0.005, glide = 0, cutoff = 0, send = 0 } = {}) {
  const o = ctx!.createOscillator(), g = ctx!.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * glide), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  let node: AudioNode = o;
  if (cutoff) { const lp = ctx!.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cutoff; o.connect(lp); node = lp; }
  node.connect(g).connect(dest);
  if (send) { const s = ctx!.createGain(); s.gain.value = send; g.connect(s).connect(verbSend); }
  o.start(t); o.stop(t + dur + 0.05);
}

function hiss(dest: AudioNode, t: number, dur: number, { vol = 0.2, from = 800, to = 6000, q = 1, type = 'bandpass' as BiquadFilterType, send = 0 } = {}) {
  const src = ctx!.createBufferSource(); src.buffer = noise; src.loop = true;
  const f = ctx!.createBiquadFilter(); f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = ctx!.createGain();
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(dest);
  if (send) { const s = ctx!.createGain(); s.gain.value = send; g.connect(s).connect(verbSend); }
  src.start(t); src.stop(t + dur + 0.05);
}

function kick(dest: AudioNode, t: number, vol = 0.8) { tone(dest, t, 150, 0.35, { vol, glide: 0.28 }); }
function snare(dest: AudioNode, t: number, vol = 0.3) { hiss(dest, t, 0.16, { vol, from: 1800, to: 1200, q: 0.7, send: 0.3 }); tone(dest, t, 190, 0.1, { vol: vol * 0.6, type: 'triangle' }); }
function hat(dest: AudioNode, t: number, vol = 0.06) { hiss(dest, t, 0.05, { vol, from: 8000, to: 9000, q: 0.5, type: 'highpass' }); }
function boom(dest: AudioNode, t: number) { tone(dest, t, 70, 1.1, { vol: 0.9, glide: 0.5, send: 0.6 }); hiss(dest, t, 0.5, { vol: 0.35, from: 400, to: 120, type: 'lowpass', send: 0.6 }); }

/* ------------------------------------------------------------ effects */
export function sfx(cue: Cue) {
  const a = audioSettings();
  if (a.on && a.captions) window.dispatchEvent(new CustomEvent('bb-caption', { detail: CAPTIONS[cue] }));
  if (!a.on || !ensure()) return;
  const t = ctx!.currentTime + 0.01, d = sfxBus;
  switch (cue) {
    case 'tap': tone(d, t, 1250, 0.05, { type: 'square', vol: 0.06, cutoff: 3000 }); break;
    case 'select': tone(d, t, 660, 0.07, { type: 'triangle', vol: 0.18 }); tone(d, t + 0.05, 990, 0.1, { type: 'triangle', vol: 0.16 }); break;
    case 'lock':
      hiss(d, t, 0.35, { vol: 0.3, from: 300, to: 7000, q: 1.5 });
      boom(d, t + 0.33); tone(d, t + 0.33, 1760, 0.4, { type: 'square', vol: 0.05, cutoff: 5000, send: 0.5 }); break;
    case 'round': kick(d, t, 0.9); snare(d, t + 0.18, 0.35); hiss(d, t, 0.6, { vol: 0.12, from: 2000, to: 300, send: 0.4 }); break;
    case 'vs': hiss(d, t, 0.5, { vol: 0.25, from: 200, to: 4000 }); boom(d, t + 0.45); tone(d, t + 0.45, 110, 0.9, { type: 'sawtooth', vol: 0.12, cutoff: 600, send: 0.4 }); break;
    case 'reveal': hiss(d, t, 0.9, { vol: 0.22, from: 300, to: 5000, q: 2 }); [57, 60, 64, 69].forEach((m, i) => tone(d, t + i * 0.18, hz(m), 0.4, { type: 'triangle', vol: 0.08 })); boom(d, t + 0.9); break;
    case 'gain': [72, 76, 79, 84].forEach((m, i) => tone(d, t + i * 0.08, hz(m), 0.5, { type: 'triangle', vol: 0.16, send: 0.4 })); break;
    case 'loss': [67, 63, 60, 55].forEach((m, i) => tone(d, t + i * 0.12, hz(m), 0.45, { type: 'sawtooth', vol: 0.09, cutoff: 1400, send: 0.3 })); break;
    case 'cash': [88, 93].forEach((m, i) => tone(d, t + i * 0.07, hz(m), 0.25, { vol: 0.12, send: 0.3 })); break;
    case 'news': [[64, 0], [64, 0.14], [71, 0.28]].forEach(([m, o]) => { tone(d, t + o!, hz(m!), 0.22, { type: 'sawtooth', vol: 0.12, cutoff: 2400, send: 0.3 }); tone(d, t + o!, hz(m! - 12), 0.22, { type: 'square', vol: 0.06, cutoff: 1200 }); }); break;
    case 'alarm': for (let i = 0; i < 3; i++) { tone(d, t + i * 0.22, 880, 0.1, { type: 'square', vol: 0.07, cutoff: 3000 }); tone(d, t + i * 0.22 + 0.11, 660, 0.1, { type: 'square', vol: 0.07, cutoff: 3000 }); } break;
    case 'victory': {
      const chords = [[60, 64, 67], [65, 69, 72], [67, 71, 74], [72, 76, 79, 84]];
      chords.forEach((c, i) => c.forEach((m) => tone(d, t + i * 0.22, hz(m), i === 3 ? 1.6 : 0.3, { type: 'sawtooth', vol: 0.07, cutoff: 3200, send: 0.5 })));
      kick(d, t + 0.66); snare(d, t + 0.66, 0.4); hiss(d, t + 0.66, 1.2, { vol: 0.1, from: 6000, to: 9000, type: 'highpass', send: 0.5 }); break;
    }
    case 'defeat': tone(d, t, 98, 1.8, { type: 'sawtooth', vol: 0.14, glide: 0.5, cutoff: 500, send: 0.5 }); tone(d, t, 104, 1.8, { type: 'sawtooth', vol: 0.1, glide: 0.5, cutoff: 500 }); kick(d, t + 0.05, 0.7); break;
    case 'radio': hiss(d, t, 0.12, { vol: 0.08, from: 2500, to: 3500, q: 3 }); tone(d, t + 0.1, 1400, 0.07, { type: 'square', vol: 0.05, cutoff: 3000 }); tone(d, t + 0.2, 1900, 0.07, { type: 'square', vol: 0.05, cutoff: 3000 }); break;
    case 'crowd': for (let i = 0; i < 4; i++) hiss(d, t + i * 0.05, 1.6, { vol: 0.09, from: 500 + i * 300, to: 900 + i * 400, q: 0.8, send: 0.7 }); tone(d, t + 0.2, 523, 0.5, { type: 'triangle', vol: 0.04, send: 0.6 }); break;
    case 'tick': tone(d, t, 2000, 0.03, { type: 'square', vol: 0.05, cutoff: 4000 }); break;
    case 'buzzer': tone(d, t, 140, 0.7, { type: 'sawtooth', vol: 0.18, cutoff: 900 }); tone(d, t, 147, 0.7, { type: 'square', vol: 0.08, cutoff: 900 }); break;
    case 'unlock': [84, 88, 91, 96].forEach((m, i) => tone(d, t + i * 0.05, hz(m), 0.35, { vol: 0.08, send: 0.6 })); break;
  }
}

/* ------------------------------------------------------------ music */
// Original four-bar loops, sequenced in sixteenth notes with a lookahead scheduler.
interface Song { bpm: number; chords: number[][]; bass: number[]; arp: boolean; drums: 'four' | 'pulse' | 'half'; lead?: (number | null)[] }
const SONGS: Record<Exclude<Theme, null>, Song> = {
  // A minor, F, C, G: neon arena synthwave.
  lobby: { bpm: 104, chords: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], bass: [33, 29, 36, 31], arp: true, drums: 'four',
    lead: [76, null, 74, 72, null, 69, null, null, 72, null, 74, 76, null, 79, null, null] },
  // D minor ostinato, B flat, G minor, A: ticking tension while you decide.
  warroom: { bpm: 112, chords: [[50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52]], bass: [38, 34, 31, 33], arp: false, drums: 'pulse' },
  // C major lift for results.
  pulse: { bpm: 96, chords: [[48, 52, 55, 59], [45, 48, 52, 55], [41, 45, 48, 52], [43, 47, 50, 53]], bass: [36, 33, 29, 31], arp: true, drums: 'half' },
};
let theme: Theme = null, playing: Song | null = null, step = 0, nextAt = 0, timer: number | null = null, intensity = 0;
let musicGain: GainNode | null = null;

export function setTheme(next: Theme, level = 0) {
  intensity = level;
  if (next === theme) return;
  theme = next;
  window.dispatchEvent(new Event('bb-audio'));
  if (audioSettings().on) startMusic();
}
export function currentThemeName(): string | null { return theme ? THEME_NAMES[theme] : null; }

function startMusic() {
  if (!ctx || !theme) { stopMusic(); return; }
  const song = SONGS[theme];
  if (playing === song && timer !== null) return;
  // Crossfade: fade the old loop out, start the new one on its own gain.
  if (musicGain) { const old = musicGain; old.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4); setTimeout(() => old.disconnect(), 2000); }
  musicGain = ctx.createGain(); musicGain.gain.value = 0.0001; musicGain.connect(musicBus);
  musicGain.gain.setTargetAtTime(1, ctx.currentTime, 0.6);
  playing = song; step = 0; nextAt = ctx.currentTime + 0.1;
  if (timer === null) timer = window.setInterval(schedule, 25);
}
function stopMusic() {
  if (timer !== null) { clearInterval(timer); timer = null; }
  if (musicGain && ctx) { const old = musicGain; old.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2); setTimeout(() => old.disconnect(), 1500); }
  musicGain = null; playing = null;
}
function schedule() {
  if (!ctx || !playing || !musicGain) return;
  if (document.hidden) { nextAt = ctx.currentTime + 0.1; return; } // stay quiet in background tabs
  const s = playing, sixteenth = 60 / s.bpm / 4, out = musicGain;
  while (nextAt < ctx.currentTime + 0.12) {
    const bar = Math.floor(step / 16) % 4, pos = step % 16, t = nextAt, chord = s.chords[bar]!;
    if (pos === 0) chord.forEach((m) => tone(out, t, hz(m + 12), sixteenth * 15, { type: 'sawtooth', vol: 0.035, attack: 0.25, cutoff: 1100, send: 0.5 }));
    if (s.drums === 'pulse' ? pos % 2 === 0 : pos % 4 === 0 || pos === 14) tone(out, t, hz(s.bass[bar]! + (pos === 14 ? 12 : 0)), sixteenth * 1.6, { type: 'sawtooth', vol: 0.11, cutoff: 420 });
    if (s.arp && pos % 2 === 1) tone(out, t, hz(chord[(pos >> 1) % chord.length]! + 24), sixteenth * 1.5, { type: 'square', vol: 0.025, cutoff: 2600, send: 0.3 });
    if (s.lead && bar % 2 === 1) { const m = s.lead[pos]; if (m) tone(out, t, hz(m), sixteenth * 2.5, { type: 'triangle', vol: 0.05, send: 0.5 }); }
    if (s.drums === 'four') { if (pos % 4 === 0) kick(out, t, 0.45); if (pos === 4 || pos === 12) snare(out, t, 0.15); if (pos % 2 === 1) hat(out, t); }
    if (s.drums === 'half') { if (pos === 0 || pos === 10) kick(out, t, 0.4); if (pos === 8) snare(out, t, 0.14); if (pos % 4 === 2) hat(out, t); }
    if (s.drums === 'pulse') {
      // Builds with the round: ticks, then a heartbeat kick, then off-beat hats.
      hat(out, t, pos % 4 === 0 ? 0.05 : 0.025);
      if (intensity >= 1 && (pos === 0 || pos === 3)) kick(out, t, 0.35);
      if (intensity >= 2 && pos % 4 === 2) hiss(out, t, 0.08, { vol: 0.04, from: 5000, to: 7000 });
    }
    nextAt += sixteenth; step++;
  }
}

/** Short vibration on supporting phones, only when sound is on. */
export function buzz(ms = 30) { if (audioSettings().on) try { navigator.vibrate?.(ms); } catch { /* unsupported */ } }
