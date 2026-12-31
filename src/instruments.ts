// The band: every instrument is made on the spot with Web Audio, so there are no
// sound files to load. The tunes they play are in data/tunes.ts.

/** What a note needs: where to play it, when, how high, how long and how loud. */
type Play = (ctx: BaseAudioContext, out: AudioNode, t: number, hz: number, secs: number, vol: number) => void;

/** The same "random" numbers every time. */
function dice(seed: number) {
  let x = seed;
  return () => {
    x = (x * 16807) % 2147483647;
    return x / 1073741823.5 - 1;
  };
}

const buffers = new Map<string, AudioBuffer>();
function kept(key: string, rate: number, length: number, fill: (wave: Float32Array) => void): AudioBuffer {
  let buffer = buffers.get(key);
  if (!buffer) {
    buffer = new AudioBuffer({ length: Math.ceil(length), sampleRate: rate });
    fill(buffer.getChannelData(0));
    buffers.set(key, buffer);
  }
  return buffer;
}

const noise = () =>
  kept('noise', 22050, 22050 * 3, (wave) => {
    const roll = dice(7);
    for (let i = 0; i < wave.length; i++) wave[i] = roll();
  });

// ------------------------------------------------------------------- strings

const RATE = 44100;
/** A plucked string: a burst of noise going round and round, losing its edge each time. */
function string(hz: number, soft: number, ring: number): { buffer: AudioBuffer; speed: number } {
  const n = Math.max(2, Math.round(RATE / hz - 0.5));
  const buffer = kept(`string ${n} ${soft} ${ring}`, RATE, RATE * 2, (wave) => {
    const roll = dice(n + 11);
    let last = 0;
    for (let i = 0; i < n; i++) {
      last += (roll() - last) * (1 - soft);
      wave[i] = last;
    }
    let sum = 0;
    let top = 0;
    for (let i = 0; i < n; i++) sum += wave[i];
    for (let i = 0; i < n; i++) wave[i] -= sum / n;
    for (let i = 0; i < n; i++) top = Math.max(top, Math.abs(wave[i]));
    for (let i = 0; i < n; i++) wave[i] /= top || 1;
    // The same ring time whether the note is high or low.
    const keep = Math.pow(0.001, n / RATE / ring);
    for (let i = n; i < wave.length; i++) wave[i] = keep * 0.5 * (wave[i - n] + (i > n ? wave[i - n - 1] : 0));
  });
  return { buffer, speed: (hz * (n + 0.5)) / RATE };
}

interface PluckOptions {
  /** 0 is bright like a harpsichord, 0.9 is round like a harp. */
  soft?: number;
  /** Seconds it rings for. */
  ring?: number;
  /** Slides up into the note, by this many cents. */
  bend?: number;
  /** Damped with a finger after this many seconds. */
  stop?: number;
}
const pluck =
  ({ soft = 0.5, ring = 2.4, bend = 0, stop }: PluckOptions): Play =>
  (ctx, out, t, hz, _secs, vol) => {
    const { buffer, speed } = string(hz, soft, ring);
    const source = new AudioBufferSourceNode(ctx, { buffer, playbackRate: speed });
    const end = t + (stop ?? 1.9);
    const gain = new GainNode(ctx, { gain: vol });
    if (bend) {
      source.playbackRate.setValueAtTime(speed * 2 ** (-bend / 1200), t);
      source.playbackRate.linearRampToValueAtTime(speed, t + 0.09);
    }
    gain.gain.setValueAtTime(vol, end - (stop ? stop * 0.6 : 0.4));
    gain.gain.linearRampToValueAtTime(0, end);
    source.connect(gain).connect(out);
    source.start(t);
    source.stop(end + 0.01);
  };

// --------------------------------------------------------------------- bells

/** Struck things: [how many times the note, how loud, seconds it rings]. */
const struck =
  (tones: [number, number, number][]): Play =>
  (ctx, out, t, hz, _secs, vol) => {
    for (const [times, loud, ring] of tones) {
      if (hz * times > 12000) continue;
      const tone = new OscillatorNode(ctx, { type: 'sine', frequency: hz * times });
      const gain = new GainNode(ctx, { gain: 0 });
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(vol * loud, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(vol * loud * 0.001 + 1e-6, t + ring);
      tone.connect(gain).connect(out);
      tone.start(t);
      tone.stop(t + ring);
    }
  };

// ---------------------------------------------------------- blown and bowed

interface HeldOptions {
  waves: [OscillatorType, times: number, loud: number, cents?: number][];
  /** Seconds to swell up and to die away. */
  rise?: number;
  fall?: number;
  /** Takes the buzz off above this. */
  mellow?: number;
  /** Wobble in cents, and how many a second. */
  wobble?: number;
  pace?: number;
  /** Slides into the note from this many cents away. */
  slide?: number;
  breath?: number;
  /** How much of its time a note fills: less than 1 is bouncy. */
  fill?: number;
}
const held =
  ({
    waves,
    rise = 0.05,
    fall = 0.12,
    mellow,
    wobble = 0,
    pace = 5,
    slide = 0,
    breath = 0,
    fill = 1,
  }: HeldOptions): Play =>
  (ctx, out, t, hz, secs, vol) => {
    const long = Math.max(0.08, secs * fill);
    const up = Math.min(rise, long * 0.5);
    const end = t + long + fall;
    const gain = new GainNode(ctx, { gain: 0 });
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + up);
    gain.gain.setValueAtTime(vol, t + long);
    gain.gain.linearRampToValueAtTime(0, end);
    let into: AudioNode = gain;
    if (mellow) {
      into = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: mellow, Q: 0.4 });
      into.connect(gain);
    }
    gain.connect(out);
    let sway: GainNode | undefined;
    if (wobble) {
      const lfo = new OscillatorNode(ctx, { frequency: pace });
      sway = new GainNode(ctx, { gain: 0 });
      // A player holds a note still before letting it tremble.
      sway.gain.setValueAtTime(0, t);
      sway.gain.linearRampToValueAtTime(wobble, t + Math.min(0.5, long));
      lfo.connect(sway);
      lfo.start(t);
      lfo.stop(end);
    }
    for (const [type, times, loud, cents = 0] of waves) {
      const tone = new OscillatorNode(ctx, { type, frequency: hz * times, detune: cents });
      if (slide) {
        tone.detune.setValueAtTime(cents + slide, t);
        tone.detune.linearRampToValueAtTime(cents, t + Math.min(0.16, long * 0.4));
      }
      sway?.connect(tone.detune);
      tone.connect(new GainNode(ctx, { gain: loud })).connect(into);
      tone.start(t);
      tone.stop(end);
    }
    if (breath) {
      const air = new AudioBufferSourceNode(ctx, { buffer: noise(), loop: true });
      air
        .connect(new BiquadFilterNode(ctx, { type: 'bandpass', frequency: hz * 2, Q: 1.2 }))
        .connect(new GainNode(ctx, { gain: breath }))
        .connect(gain);
      air.start(t, (t * 0.37) % 2);
      air.stop(end);
    }
  };

// --------------------------------------------------------------------- drums

/** A drum skin: a low note that drops as it's hit. */
const drum =
  (from: number, to: number, ring: number): Play =>
  (ctx, out, t, _hz, _secs, vol) => {
    const tone = new OscillatorNode(ctx, { frequency: from });
    const gain = new GainNode(ctx, { gain: vol });
    tone.frequency.setValueAtTime(from, t);
    tone.frequency.exponentialRampToValueAtTime(to, t + ring * 0.35);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.0005, t + ring);
    tone.connect(gain).connect(out);
    tone.start(t);
    tone.stop(t + ring);
  };
/** Shakers, brushes and claps: a puff of noise. */
const puff =
  (type: BiquadFilterType, hz: number, Q: number, ring: number, soft = 0.002): Play =>
  (ctx, out, t, _hz, _secs, vol) => {
    const hiss = new AudioBufferSourceNode(ctx, { buffer: noise() });
    const gain = new GainNode(ctx, { gain: 0 });
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + soft);
    gain.gain.exponentialRampToValueAtTime(0.0005, t + soft + ring);
    hiss
      .connect(new BiquadFilterNode(ctx, { type, frequency: hz, Q }))
      .connect(gain)
      .connect(out);
    hiss.start(t, (t * 0.61) % 2);
    hiss.stop(t + soft + ring);
  };
/** Little noises from nature: [hz from, hz to, starts after, lasts]. */
const chirp =
  (notes: [number, number, number, number][]): Play =>
  (ctx, out, t, _hz, _secs, vol) => {
    for (const [from, to, wait, long] of notes) {
      const s = t + wait;
      const tone = new OscillatorNode(ctx, { frequency: from });
      const gain = new GainNode(ctx, { gain: 0 });
      tone.frequency.setValueAtTime(from, s);
      tone.frequency.exponentialRampToValueAtTime(to, s + long);
      gain.gain.setValueAtTime(0, s);
      gain.gain.linearRampToValueAtTime(vol, s + long * 0.3);
      gain.gain.linearRampToValueAtTime(0, s + long);
      tone.connect(gain).connect(out);
      tone.start(s);
      tone.stop(s + long + 0.01);
    }
  };
const together =
  (...all: Play[]): Play =>
  (...note) =>
    all.forEach((one) => one(...note));

// ------------------------------------------------------------------ the band

export const BAND = {
  koto: pluck({ soft: 0.25, ring: 2.6, bend: 25 }),
  guzheng: pluck({ soft: 0.15, ring: 3, bend: 70 }),
  oud: pluck({ soft: 0.45, ring: 1.2, bend: 35 }),
  harp: pluck({ soft: 0.82, ring: 3 }),
  harpsichord: pluck({ soft: 0, ring: 1.6 }),
  ukulele: pluck({ soft: 0.7, ring: 0.9 }),
  banjo: pluck({ soft: 0.2, ring: 0.7 }),
  pizzicato: pluck({ soft: 0.8, ring: 0.8, stop: 0.32 }),

  musicBox: struck([
    [1, 1, 1.6],
    [3, 0.16, 0.7],
    [6.2, 0.06, 0.25],
  ]),
  celesta: struck([
    [1, 1, 1.4],
    [4, 0.2, 0.5],
  ]),
  marimba: struck([
    [1, 1, 0.55],
    [3.9, 0.22, 0.12],
  ]),
  xylophone: struck([
    [1, 1, 0.3],
    [3, 0.35, 0.12],
    [6, 0.1, 0.05],
  ]),
  steelDrum: struck([
    [1, 1, 0.9],
    [2, 0.5, 0.6],
    [3, 0.16, 0.3],
    [4.1, 0.1, 0.2],
  ]),
  piano: struck([
    [1, 1, 1.3],
    [2, 0.42, 0.9],
    [3, 0.2, 0.6],
    [4, 0.1, 0.4],
  ]),
  electricPiano: struck([
    [1, 1, 2],
    [2, 0.14, 1.2],
    [7, 0.05, 0.12],
  ]),
  churchBell: struck([
    [0.5, 0.7, 5],
    [1, 1, 4.4],
    [1.19, 0.6, 3.4],
    [1.5, 0.4, 2.6],
    [2, 0.5, 2.4],
    [2.74, 0.25, 1.4],
  ]),
  gong: struck([
    [1, 1, 5],
    [1.48, 0.7, 4],
    [2.09, 0.5, 3],
    [2.93, 0.35, 2.2],
    [4.1, 0.2, 1.4],
  ]),

  flute: held({
    waves: [
      ['sine', 1, 0.8],
      ['triangle', 1, 0.25],
      ['sine', 2, 0.12],
    ],
    rise: 0.06,
    wobble: 12,
    breath: 0.05,
  }),
  shakuhachi: held({
    waves: [
      ['sine', 1, 0.9],
      ['sine', 2, 0.18],
    ],
    rise: 0.22,
    fall: 0.35,
    wobble: 24,
    pace: 4.4,
    slide: -90,
    breath: 0.22,
  }),
  whistle: held({
    waves: [['sine', 1, 1]],
    rise: 0.04,
    fall: 0.08,
    wobble: 14,
    pace: 5.6,
    slide: -60,
    breath: 0.03,
    fill: 0.85,
  }),
  clarinet: held({
    waves: [
      ['square', 1, 0.5],
      ['sine', 1, 0.5],
    ],
    mellow: 1700,
    rise: 0.03,
    wobble: 6,
    fill: 0.8,
  }),
  brass: held({
    waves: [
      ['sawtooth', 1, 0.6],
      ['sawtooth', 1, 0.4, 7],
    ],
    mellow: 1300,
    rise: 0.05,
    wobble: 5,
    fill: 0.85,
  }),
  bassoon: held({
    waves: [
      ['square', 1, 0.5],
      ['triangle', 1, 0.6],
    ],
    mellow: 650,
    rise: 0.015,
    fall: 0.06,
    fill: 0.45,
  }),
  tuba: held({
    waves: [
      ['triangle', 1, 0.9],
      ['sine', 1, 0.5],
    ],
    mellow: 600,
    rise: 0.02,
    fall: 0.08,
    fill: 0.6,
  }),
  bass: held({ waves: [['triangle', 1, 1]], mellow: 700, rise: 0.01, fall: 0.1, fill: 0.8 }),
  organ: held({
    waves: [
      ['sine', 1, 0.6],
      ['sine', 2, 0.35],
      ['sine', 3, 0.16],
      ['sine', 4, 0.14],
    ],
    rise: 0.12,
    fall: 0.4,
    wobble: 4,
  }),
  theremin: held({
    waves: [
      ['sine', 1, 0.9],
      ['triangle', 1, 0.15],
    ],
    rise: 0.2,
    fall: 0.35,
    wobble: 38,
    pace: 5.8,
    slide: -200,
  }),
  strings: held({
    waves: [
      ['sawtooth', 1, 0.4, -7],
      ['sawtooth', 1, 0.4, 7],
    ],
    mellow: 900,
    rise: 0.6,
    fall: 0.9,
  }),
  choir: held({
    waves: [
      ['triangle', 1, 0.6, -6],
      ['triangle', 1, 0.6, 6],
      ['sine', 2, 0.15],
    ],
    mellow: 1500,
    rise: 0.7,
    fall: 1,
    wobble: 9,
    pace: 4.6,
  }),

  kick: drum(130, 48, 0.28),
  taiko: together(drum(150, 62, 0.75), puff('lowpass', 1100, 0.5, 0.09)),
  shaker: puff('highpass', 6000, 0.5, 0.06, 0.015),
  brush: puff('bandpass', 3800, 0.6, 0.12, 0.02),
  clap: puff('bandpass', 1500, 1, 0.13),
  sleighBells: together(
    puff('highpass', 7500, 0.6, 0.12),
    chirp([
      [6300, 6300, 0, 0.09],
      [7100, 7100, 0.03, 0.08],
    ]),
  ),
  woodblock: struck([
    [1, 1, 0.09],
    [1.5, 0.5, 0.05],
  ]),

  bird: chirp([
    [2600, 3500, 0, 0.09],
    [3500, 2900, 0.13, 0.08],
    [2800, 3900, 0.27, 0.12],
  ]),
  bubble: chirp([
    [340, 760, 0, 0.09],
    [420, 980, 0.16, 0.08],
    [300, 640, 0.36, 0.1],
  ]),
  cricket: chirp([
    [4300, 4300, 0, 0.035],
    [4300, 4300, 0.055, 0.035],
    [4300, 4300, 0.11, 0.035],
    [4300, 4300, 0.165, 0.035],
  ]),
} satisfies Record<string, Play>;
export type Instrument = keyof typeof BAND;

/** Weather that never stops: [filter, hz, loudness, seconds from one gust to the next]. */
const WEATHER = {
  waves: ['lowpass', 620, 0.2, 7],
  wind: ['bandpass', 420, 0.3, 9],
  rumble: ['lowpass', 90, 0.9, 5],
} as const;
export type Weather = keyof typeof WEATHER;

export function weather(ctx: BaseAudioContext, out: AudioNode, kind: Weather, t: number): () => void {
  const [type, hz, loud, gust] = WEATHER[kind];
  const air = new AudioBufferSourceNode(ctx, { buffer: noise(), loop: true });
  const filter = new BiquadFilterNode(ctx, { type, frequency: hz, Q: type === 'bandpass' ? 2 : 0.3 });
  const gain = new GainNode(ctx, { gain: loud * 0.6 });
  const swell = new OscillatorNode(ctx, { frequency: 1 / gust });
  swell.connect(new GainNode(ctx, { gain: loud * 0.4 })).connect(gain.gain);
  if (type === 'bandpass') swell.connect(new GainNode(ctx, { gain: 170 })).connect(filter.frequency);
  air.connect(filter).connect(gain).connect(out);
  air.start(t);
  swell.start(t);
  return () => {
    air.stop();
    swell.stop();
  };
}

/** The room they play in: a soft echo dying away. */
export function hall(ctx: BaseAudioContext): ConvolverNode {
  const rate = ctx.sampleRate;
  const buffer = new AudioBuffer({ length: Math.ceil(rate * 1.7), numberOfChannels: 2, sampleRate: rate });
  for (const side of [0, 1]) {
    const roll = dice(31 + side);
    const wave = buffer.getChannelData(side);
    for (let i = 0; i < wave.length; i++) wave[i] = roll() * (1 - i / wave.length) ** 3;
  }
  return new ConvolverNode(ctx, { buffer });
}
