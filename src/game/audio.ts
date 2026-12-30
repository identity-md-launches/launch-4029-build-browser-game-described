// Every sound is made here from oscillators and noise. Under everything runs the
// wind, which rises with his speed, and the rain; over them a low string figure in
// D minor that gains voices as districts light up and drums when he is hunted. The
// airship brings its own tune, a slow waltz on a steam organ, out of the dark.
import type { Kit } from '../platform/kit/types';

export type SoundName =
  | 'jump' | 'cape' | 'fold' | 'land' | 'heavy' | 'fire' | 'latch' | 'boost' | 'empty' | 'throw' | 'clink'
  | 'strike' | 'hit' | 'down' | 'pop' | 'laugh' | 'spotted' | 'swing' | 'shot' | 'hurt' | 'power' | 'district' | 'signal' | 'ready' | 'door' | 'win' | 'lose'
  | 'cell' | 'shock' | 'skim' | 'drone' | 'glare' | 'lunge' | 'wreck' | 'clang' | 'burst' | 'horn' | 'charged' | 'alarm'
  | 'step' | 'thunder' | 'heart' | 'spark' | 'spill';

export interface SoundState {
  /** 0 to 1: speed through the air. */
  wind: number;
  /** Districts lit, 0 to 3. */
  lit: number;
  /** 0 to 1: how hard he is hunted. */
  danger: number;
  /** 0 to 1: how near a running generator is. */
  hum: number;
  /** 0 to 1: how near the airship is. */
  ship: number;
  /** The last fight: the music drives. */
  peak: boolean;
  /** 0 to 1: how hard it rains. */
  rain: number;
  /** 0 to 1: how badly he is hurt. Below a third of his health it is a heartbeat. */
  pain: number;
  /** False on the title and end screens: the music thins out. */
  playing: boolean;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  /** `pan` is -1 at the left ear, 1 at the right. */
  play(name: SoundName, level?: number, pan?: number): void;
  /** The engine turning over while a generator is restarted. 0 stops it. */
  crank(progress: number): void;
}

const ROOT = 73.42; // D2
const note = (n: number): number => ROOT * Math.pow(2, n / 12);
// Four bars of roots, and the figure the low strings play over each.
const ROOTS = [0, -4, 3, -5];
const FIGURE = [0, 7, 3, 7, 0, 8, 3, 7];
const LINE = [24, 22, 19, 20, 27, 24, 22, 19];
// The organ's waltz, in quavers: three to the bar, and rests where it draws breath.
const WALTZ = [24, 27, 31, 30, 27, -1, 26, 29, 32, 31, 29, -1, 24, 31, 36, 34, 31, 27, 26, 25, 24, -1, 19, -1];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const dry = ctx.createGain();
  dry.gain.value = 0.9;
  const glue = ctx.createDynamicsCompressor();
  glue.threshold.value = -14;
  glue.ratio.value = 4;
  dry.connect(glue).connect(out);

  // A long dark room: decaying noise.
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 2.8), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    let smooth = 0;
    for (let i = 0; i < data.length; i += 1) {
      const t = i / data.length;
      smooth += (Math.random() * 2 - 1 - smooth) * (0.75 - t * 0.5);
      data[i] = smooth * Math.pow(1 - t, 3);
    }
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.5;
  reverb.connect(wet).connect(glue);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const grain = noise.getChannelData(0);
  for (let i = 0; i < grain.length; i += 1) grain[i] = Math.random() * 2 - 1;
  const loop = (): AudioBufferSourceNode => { const n = ctx.createBufferSource(); n.buffer = noise; n.loop = true; n.start(); return n; };

  const windFilter = ctx.createBiquadFilter();
  windFilter.type = 'bandpass';
  windFilter.frequency.value = 380;
  windFilter.Q.value = 0.8;
  const windGain = ctx.createGain();
  windGain.gain.value = 0.07;
  loop().connect(windFilter).connect(windGain).connect(dry);
  const rumbleFilter = ctx.createBiquadFilter();
  rumbleFilter.type = 'lowpass';
  rumbleFilter.frequency.value = 95;
  const rumbleGain = ctx.createGain();
  rumbleGain.gain.value = 0.2;
  loop().connect(rumbleFilter).connect(rumbleGain).connect(dry);

  // Rain: a wide hiss, and a lower patter that comes and goes.
  const hissFilter = ctx.createBiquadFilter();
  hissFilter.type = 'bandpass';
  hissFilter.frequency.value = 5200;
  hissFilter.Q.value = 0.4;
  const hissGain = ctx.createGain();
  hissGain.gain.value = 0;
  loop().connect(hissFilter).connect(hissGain).connect(dry);
  const patterFilter = ctx.createBiquadFilter();
  patterFilter.type = 'bandpass';
  patterFilter.frequency.value = 1150;
  patterFilter.Q.value = 1.1;
  const patterGain = ctx.createGain();
  patterGain.gain.value = 0;
  loop().connect(patterFilter).connect(patterGain).connect(dry);

  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.frequency.value = 380;
  const padGain = ctx.createGain();
  padGain.gain.value = 0;
  padFilter.connect(padGain).connect(dry);
  padGain.connect(reverb);
  const PAD = [0, 7, 12, 15];
  const pad = PAD.map((n, i) => [-6, 5].map((cents) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = note(n);
    osc.detune.value = cents + i;
    osc.connect(padFilter);
    osc.start();
    return osc;
  }));

  const engine = ctx.createOscillator();
  engine.type = 'sawtooth';
  engine.frequency.value = 30;
  const engineFilter = ctx.createBiquadFilter();
  engineFilter.type = 'lowpass';
  engineFilter.frequency.value = 420;
  const engineGain = ctx.createGain();
  engineGain.gain.value = 0;
  engine.connect(engineFilter).connect(engineGain).connect(dry);
  engine.start();
  const mains = ctx.createOscillator();
  mains.type = 'triangle';
  mains.frequency.value = 110;
  const mainsGain = ctx.createGain();
  mainsGain.gain.value = 0;
  mains.connect(mainsGain).connect(dry);
  mains.start();

  // The airship's engines: two notes a little apart, beating against each other.
  const shipFilter = ctx.createBiquadFilter();
  shipFilter.type = 'lowpass';
  shipFilter.frequency.value = 210;
  const shipGain = ctx.createGain();
  shipGain.gain.value = 0;
  for (const pitch of [48, 51.3]) {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = pitch;
    osc.connect(shipFilter);
    osc.start();
  }
  shipFilter.connect(shipGain).connect(dry);

  /** Where a sound is sent: straight on, or through a panner set for one sound. */
  let bus: AudioNode = dry;
  const tone = (type: OscillatorType, from: number, to: number, at: number, length: number, peak: number, echo = 0.25, attack = 0.006) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, at);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(18, to), at + length);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain).connect(bus);
    if (echo > 0) { const e = ctx.createGain(); e.gain.value = echo; gain.connect(e).connect(reverb); }
    osc.start(at);
    osc.stop(at + length + 0.05);
  };
  const hush = (kind: BiquadFilterType, from: number, to: number, at: number, length: number, peak: number, echo = 0.2, attack = 0.006, q = 0.8) => {
    const node = ctx.createBufferSource();
    node.buffer = noise;
    node.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, at);
    if (to !== from) filter.frequency.exponentialRampToValueAtTime(to, at + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    node.connect(filter).connect(gain).connect(bus);
    if (echo > 0) { const e = ctx.createGain(); e.gain.value = echo; gain.connect(e).connect(reverb); }
    node.start(at, Math.random());
    node.stop(at + length + 0.05);
  };
  /** A bowed note: saw through a filter that opens and shuts. */
  const bow = (pitch: number, at: number, length: number, peak: number, bright: number) => {
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = pitch;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.Q.value = 2;
    filter.frequency.setValueAtTime(bright, at);
    filter.frequency.exponentialRampToValueAtTime(160, at + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(peak, at + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(filter).connect(gain).connect(bus);
    const e = ctx.createGain();
    e.gain.value = 0.35;
    gain.connect(e).connect(reverb);
    osc.start(at);
    osc.stop(at + length + 0.05);
  };
  /** Professor Folly, far off: a wheezing giggle that climbs and then collapses, through two vowels. */
  const laugh = (at: number, peak: number) => {
    for (let i = 0; i < 7; i += 1) {
      const t = at + i * 0.12 + (i > 4 ? 0.12 + (i - 4) * 0.05 : 0);
      const pitch = i < 5 ? 240 + i * 38 : 300 - (i - 5) * 70;
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(pitch * 1.12, t);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.82, t + 0.1);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(peak * (1 - i * 0.07), t + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.115);
      for (const [f, q] of [[820, 7], [1350, 9]]) {
        const vowel = ctx.createBiquadFilter();
        vowel.type = 'bandpass';
        vowel.frequency.value = f;
        vowel.Q.value = q;
        osc.connect(vowel).connect(gain);
      }
      gain.connect(bus);
      const e = ctx.createGain();
      e.gain.value = 0.9;
      gain.connect(e).connect(reverb);
      osc.start(t);
      osc.stop(t + 0.14);
      hush('highpass', 2200, 1800, t, 0.05, peak * 0.12, 0.4);
    }
  };

  let step = 0;
  let beatIn = 0;
  let nextAt = 0;
  let clock = 0;

  return {
    update(dt, s) {
      clock += dt;
      const now = ctx.currentTime;
      windFilter.frequency.setTargetAtTime(330 + s.wind * 900 + Math.sin(clock * 0.31) * 90, now, 0.15);
      windGain.gain.setTargetAtTime(0.05 + s.wind * 0.34 + Math.sin(clock * 0.47) * 0.015, now, 0.12);
      padFilter.frequency.setTargetAtTime(300 + s.lit * 190 + s.danger * 260, now, 0.8);
      padGain.gain.setTargetAtTime(s.playing ? 0.026 + s.lit * 0.004 : 0.034, now, 1);
      hissGain.gain.setTargetAtTime(s.rain * 0.05, now, 0.6);
      patterGain.gain.setTargetAtTime(s.rain * (0.035 + Math.sin(clock * 0.9) * 0.012 + Math.sin(clock * 2.7) * 0.008), now, 0.3);
      if (s.playing && s.pain > 0.67) {
        beatIn -= dt;
        if (beatIn <= 0) { beatIn = 1.05 - (s.pain - 0.67) * 1.1; tone('sine', 62, 40, now, 0.14, 0.34, 0, 0.01); tone('sine', 54, 36, now + 0.19, 0.16, 0.24, 0, 0.01); }
      }
      mainsGain.gain.setTargetAtTime(s.hum * 0.05, now, 0.2);
      shipGain.gain.setTargetAtTime(s.ship * 0.13, now, 0.4);

      // Sixteen quavers to a pair of bars, worked out a little ahead of time.
      if (nextAt < now - 0.5) nextAt = now + 0.05;
      const quaver = s.peak ? 0.185 : s.danger > 0.3 ? 0.21 : 0.245;
      while (nextAt < now + 0.14) {
        const bar = Math.floor(step / 8) % 4;
        const beat = step % 8;
        const root = ROOTS[bar];
        if (beat === 0) pad.forEach((pair, i) => pair.forEach((osc) => osc.frequency.setTargetAtTime(note(root + PAD[i]), nextAt, 0.25)));
        // The steam organ: a breathy pipe, an octave whistle over it, a low chuff on the first of three.
        if (s.ship > 0.12) {
          const pipe = WALTZ[step % WALTZ.length];
          const loud = Math.min(1, (s.ship - 0.12) * 1.5) * 0.05;
          if (pipe >= 0) { tone('triangle', note(pipe) * 0.997, note(pipe), nextAt, quaver * 1.5, loud, 0.8, 0.03); tone('sine', note(pipe + 12), note(pipe + 12), nextAt, quaver * 1.3, loud * 0.4, 0.8, 0.03); hush('bandpass', note(pipe + 12), note(pipe + 12), nextAt, 0.09, loud * 0.8, 0.4, 0.01, 6); }
          if (step % 3 === 0) tone('triangle', note(root + 12), note(root + 12), nextAt, quaver * 1.1, loud * 0.8, 0.6, 0.02);
        }
        if (!s.playing && beat % 4 === 0) {
          // Title and end: a slow harp of the same figure.
          const n = root + 24 + FIGURE[(beat + bar * 2) % 8];
          tone('triangle', note(n), note(n), nextAt, 1.9, 0.055, 0.9, 0.01);
        }
        if (s.playing) {
          const strong = beat % 4 === 0;
          bow(note(root + FIGURE[beat]), nextAt, quaver * 0.95, strong ? 0.12 : 0.07, 520 + s.danger * 900 + s.lit * 120);
          if (s.lit > 0 && beat % 2 === 0) bow(note(root + 12 + FIGURE[(beat + 3) % 8]), nextAt, quaver * 1.6, 0.03 + s.lit * 0.008, 900 + s.lit * 260);
          if (s.lit > 1 && (step % 32) >= 16 && beat % 4 === 0) tone('triangle', note(LINE[Math.floor(step / 4) % 8]), note(LINE[Math.floor(step / 4) % 8]), nextAt, 1.5, 0.05, 1, 0.06);
          if (s.peak && beat % 4 === 0) bow(note(root + 24 + FIGURE[(beat + Math.floor(step / 8)) % 8]), nextAt, quaver * 3.6, 0.075, 2400);
          if (beat === 0 || ((s.danger > 0.3 || s.peak) && (beat === 3 || beat === 6))) { tone('sine', 92, 38, nextAt, 0.34, 0.3 + s.danger * 0.16, 0.2, 0.004); hush('lowpass', 320, 90, nextAt, 0.16, 0.16, 0.2); }
          if (s.danger > 0.3 && beat % 2 === 1) hush('bandpass', 3800, 3000, nextAt, 0.05, 0.05, 0.1, 0.002);
        }
        step += 1;
        nextAt += quaver;
      }
    },
    crank(progress) {
      const now = ctx.currentTime;
      engineGain.gain.setTargetAtTime(progress > 0 ? 0.1 + progress * 0.08 : 0, now, 0.05);
      engine.frequency.setTargetAtTime(24 + progress * 62 + Math.sin(clock * 24) * 6 * (1 - progress), now, 0.05);
      engineFilter.frequency.setTargetAtTime(300 + progress * 900, now, 0.08);
    },
    play(name, level = 1, pan = 0) {
      bus = dry;
      if (Math.abs(pan) > 0.05) { const panner = ctx.createStereoPanner(); panner.pan.value = Math.max(-0.85, Math.min(0.85, pan)); panner.connect(dry); bus = panner; }
      const now = ctx.currentTime + 0.004;
      const l = Math.max(0.02, Math.min(1, level));
      if (name === 'jump') { hush('bandpass', 380, 900, now, 0.16, 0.14, 0.05); tone('sine', 120, 190, now, 0.1, 0.09, 0); }
      else if (name === 'cape') { hush('lowpass', 1500, 260, now, 0.34, 0.5, 0.2, 0.012); hush('bandpass', 240, 520, now + 0.03, 0.3, 0.34, 0.1); tone('sine', 82, 58, now, 0.2, 0.22, 0); }
      else if (name === 'fold') hush('lowpass', 900, 200, now, 0.18, 0.24, 0.05);
      else if (name === 'land') { tone('sine', 110, 42, now, 0.17, 0.3 * l, 0.1); hush('lowpass', 700, 160, now, 0.14, 0.3 * l, 0.1); }
      else if (name === 'heavy') { tone('sine', 92, 28, now, 0.42, 0.55, 0.3); hush('lowpass', 900, 110, now, 0.34, 0.6, 0.3); }
      else if (name === 'fire') { hush('highpass', 1200, 4200, now, 0.1, 0.3, 0.2, 0.002); tone('square', 420, 120, now, 0.08, 0.1, 0.1); hush('bandpass', 2600, 5400, now + 0.04, 0.24, 0.12, 0.2, 0.02, 5); }
      else if (name === 'latch') { tone('triangle', 1700, 1250, now, 0.14, 0.17, 0.6, 0.002); tone('square', 640, 620, now, 0.04, 0.09, 0.3, 0.002); tone('sawtooth', 110, 430, now + 0.03, 0.5, 0.045, 0.1, 0.06); }
      else if (name === 'boost') { hush('bandpass', 420, 2400, now, 0.4, 0.42, 0.3, 0.02, 1.2); tone('sine', 130, 330, now, 0.24, 0.14, 0.2); }
      else if (name === 'empty') tone('square', 150, 118, now, 0.07, 0.055, 0);
      else if (name === 'throw') { for (let i = 0; i < 4; i += 1) hush('bandpass', 1500 + i * 330, 1000, now + i * 0.055, 0.06, 0.24 - i * 0.045, 0.2, 0.01, 3); }
      else if (name === 'clink') { tone('triangle', 2700, 2300, now, 0.22, 0.1, 0.8, 0.002); tone('triangle', 4100, 3900, now, 0.12, 0.05, 0.6, 0.002); }
      else if (name === 'strike') { hush('bandpass', 320, 1500, now, 0.2, 0.44, 0.1, 0.02, 1.3); }
      else if (name === 'hit') { tone('sine', 160, 52, now, 0.16, 0.6, 0.15, 0.002); hush('lowpass', 1900, 220, now, 0.12, 0.65, 0.2, 0.002); }
      else if (name === 'down') { tone('sine', 120, 34, now, 0.34, 0.6, 0.35, 0.002); hush('lowpass', 2300, 160, now, 0.22, 0.7, 0.35, 0.002); hush('lowpass', 420, 90, now + 0.3, 0.2, 0.3, 0.2); }
      else if (name === 'pop') { hush('highpass', 700, 3000, now, 0.07, 0.7 * l, 0.6, 0.001); tone('sine', 480, 90, now, 0.12, 0.32 * l, 0.3, 0.001); hush('bandpass', 3400, 1500, now + 0.04, 0.9, 0.12 * l, 0.3, 0.03); }
      else if (name === 'laugh') laugh(now, 0.42 * l);
      else if (name === 'spotted') { tone('sawtooth', 294, 311, now, 0.42, 0.13, 0.6, 0.004); tone('sawtooth', 415, 440, now, 0.42, 0.1, 0.6, 0.004); }
      else if (name === 'swing') hush('bandpass', 280, 1000, now, 0.17, 0.32, 0.1, 0.03, 1.6);
      else if (name === 'shot') { hush('lowpass', 5200, 380, now, 0.11, 0.65 * l, 0.6, 0.001); tone('square', 210, 60, now, 0.07, 0.22 * l, 0.3, 0.001); }
      else if (name === 'hurt') { tone('sawtooth', 190, 62, now, 0.28, 0.24, 0.2, 0.003); hush('lowpass', 1100, 150, now, 0.24, 0.6, 0.2, 0.002); tone('sine', 72, 36, now, 0.36, 0.5, 0.1); }
      else if (name === 'power') {
        hush('lowpass', 3000, 130, now, 0.8, 0.6, 0.6, 0.004);
        tone('sine', 58, 41, now, 1.3, 0.55, 0.3);
        [0, 7, 12, 15, 19, 24].forEach((n, i) => bow(note(n + 12), now + i * 0.05, 2.4, 0.09, 2600));
      } else if (name === 'district') {
        // Breakers closing, block after block.
        for (let i = 0; i < 7; i += 1) { const t = now + i * 0.3 + (i % 2) * 0.06; tone('square', 86, 44, t, 0.11, 0.16 - i * 0.014, 0.8, 0.002); hush('lowpass', 1500, 200, t, 0.12, 0.34 - i * 0.03, 0.8, 0.002); }
      } else if (name === 'signal') {
        [0, 7, 12, 19, 24].forEach((n, i) => bow(note(n), now + i * 0.02, 3.4, 0.13, 1900));
        hush('bandpass', 260, 1500, now, 1.8, 0.24, 0.6, 0.9, 1);
      } else if (name === 'ready') { tone('sine', note(36), note(36), now, 0.14, 0.05, 0.3); }
      else if (name === 'door') { hush('lowpass', 900, 160, now, 0.22, 0.55, 0.6, 0.002); tone('square', 74, 52, now, 0.16, 0.18, 0.5, 0.002); }
      else if (name === 'cell') { [12, 19, 24, 31].forEach((n, i) => tone('triangle', note(n + 12), note(n + 12), now + i * 0.055, 0.5, 0.13, 0.7, 0.004)); hush('highpass', 2400, 6000, now, 0.3, 0.08, 0.4, 0.05); }
      else if (name === 'shock') { tone('sawtooth', 900, 46, now, 0.42, 0.3, 0.5, 0.002); hush('bandpass', 5200, 300, now, 0.5, 0.7, 0.6, 0.002, 0.7); tone('sine', 88, 26, now, 0.7, 0.6, 0.3, 0.003); }
      else if (name === 'skim') { hush('bandpass', 1400, 5200, now, 0.2, 0.3, 0.3, 0.05, 4); tone('sine', note(31), note(38), now + 0.03, 0.22, 0.1, 0.5); }
      else if (name === 'charged') { tone('triangle', note(24), note(24), now, 0.18, 0.12, 0.5); tone('triangle', note(31), note(31), now + 0.09, 0.4, 0.12, 0.7); }
      else if (name === 'drone') { tone('square', 620, 900, now, 0.13, 0.08 * l, 0.5); tone('square', 620, 900, now + 0.17, 0.13, 0.08 * l, 0.5); }
      else if (name === 'glare') tone('sawtooth', 240, 1250, now, 0.75, 0.13 * l, 0.3, 0.2);
      else if (name === 'lunge') { hush('bandpass', 2600, 420, now, 0.42, 0.55 * l, 0.3, 0.01, 1.4); tone('sawtooth', 760, 190, now, 0.4, 0.12 * l, 0.3); }
      else if (name === 'wreck') { hush('lowpass', 4200, 160, now, 0.5, 0.75 * l, 0.5, 0.002); tone('square', 320, 40, now, 0.32, 0.24 * l, 0.4, 0.002); for (let i = 0; i < 4; i += 1) tone('triangle', 1900 - i * 310, 900, now + 0.05 + i * 0.06, 0.16, 0.08 * l, 0.6, 0.002); }
      else if (name === 'clang') { tone('triangle', 720, 690, now, 0.7, 0.26, 0.8, 0.002); tone('triangle', 1130, 1100, now, 0.5, 0.14, 0.8, 0.002); hush('bandpass', 2600, 900, now, 0.12, 0.5, 0.3, 0.002); }
      else if (name === 'burst') { tone('sine', 96, 22, now, 1.1, 0.55, 0.4, 0.003); hush('lowpass', 3600, 90, now, 1.2, 0.62, 0.5, 0.003); for (let i = 0; i < 6; i += 1) hush('bandpass', 1800 + i * 240, 500, now + 0.18 + i * 0.1, 0.1, 0.22, 0.6, 0.004, 2); }
      else if (name === 'horn') { for (const n of [0, 6, 12]) bow(note(n), now, 2.6, 0.15, 1100); tone('sawtooth', 58, 55, now, 2.4, 0.16, 0.6, 0.25); }
      else if (name === 'step') { const lean = Math.random() * 0.3; hush('lowpass', 900 + lean * 900, 240, now, 0.07, 0.13 * l, 0.06, 0.003); hush('bandpass', 2600 + lean * 1500, 1500, now + 0.012, 0.09, 0.05 * l, 0.05, 0.008); tone('sine', 98, 58, now, 0.06, 0.09 * l, 0); }
      else if (name === 'thunder') { hush('lowpass', 900 * l + 160, 60, now, 2.6 + l, 0.55 * l, 0.8, 0.05 + (1 - l) * 0.4); hush('lowpass', 240, 45, now + 0.35, 3.4, 0.5 * l, 0.7, 0.3); if (l > 0.8) hush('bandpass', 2600, 300, now, 0.35, 0.4 * l, 0.6, 0.004); }
      else if (name === 'heart') tone('sine', 60, 38, now, 0.16, 0.3, 0);
      else if (name === 'spark') { hush('highpass', 3600, 6000, now, 0.05, 0.14 * l, 0.2, 0.001); tone('square', 1900, 260, now, 0.05, 0.03 * l, 0.2, 0.001); }
      else if (name === 'spill') { for (let i = 0; i < 6; i += 1) tone('triangle', note(24 + [0, 3, 7, 12, 15, 19][i]), note(24 + [0, 3, 7, 12, 15, 19][i]), now + i * 0.09, 1.3, 0.05, 0.9, 0.01); }
      else if (name === 'alarm') { for (let i = 0; i < 3; i += 1) tone('square', 466, 440, now + i * 0.24, 0.15, 0.09, 0.6); }
      else if (name === 'win') { [0, 7, 12, 16, 19, 24, 28].forEach((n, i) => bow(note(n + 12), now + i * 0.11, 3.6, 0.13, 3000)); tone('sine', 62, 36, now, 1.4, 0.5, 0.4); }
      else { [12, 8, 3, 0].forEach((n, i) => bow(note(n), now + i * 0.28, 2.1, 0.17, 800)); tone('sine', 66, 26, now, 1.6, 0.5, 0.4); laugh(now + 1.2, 0.32); }
      bus = dry;
    },
  };
}
