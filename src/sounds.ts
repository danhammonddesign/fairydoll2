import { playTune } from './music';

// Little chimes, made on the spot with Web Audio, and the switches for them and the
// music. Off until the player switches them on in the menu; the choice is remembered.

type Note = [hz: number, start: number, length: number];

const SOUNDS = {
  tap: [[523, 0, 0.1]],
  wear: [
    [659, 0, 0.16],
    [880, 0.07, 0.24],
  ],
  takeOff: [
    [587, 0, 0.14],
    [440, 0.07, 0.22],
  ],
  paint: [
    [784, 0, 0.12],
    [988, 0.05, 0.16],
  ],
  sparkle: [
    [523, 0, 0.2],
    [659, 0.07, 0.2],
    [784, 0.14, 0.2],
    [1047, 0.21, 0.4],
  ],
  undo: [
    [660, 0, 0.12],
    [494, 0.08, 0.16],
  ],
  tada: [
    [784, 0, 0.16],
    [1047, 0.1, 0.18],
    [1319, 0.2, 0.45],
  ],
} satisfies Record<string, Note[]>;

const VOLUME = 0.16;

/** One voice of a trick's sound. Pitches slide from the first to the second. `hiss` is noise at that pitch. */
type Voice = [wave: OscillatorType | 'hiss', from: number, to: number, start: number, length: number, loud?: number];
const again = <T = number>(times: T[], one: (at: T, i: number) => Voice[]) => times.flatMap(one);
const every = (gap: number, n: number, start = 0) => Array.from({ length: n }, (_, i) => start + i * gap);

const TRICK_SOUNDS = {
  giggle: again(every(0.13, 5, 0.1), (at, i) => [
    ['triangle', 880 + (i % 2) * 180, 990 + (i % 2) * 180, at, 0.11, 0.6],
  ]),
  magic: again(every(0.09, 12, 0.1), (at, i) => [
    ['sine', 660 * 1.1225 ** [0, 2, 4, 7, 9][i % 5] * (i > 4 ? 2 : 1), 0, at, 0.5, 0.5],
  ]),
  fireworks: again([0.35, 0.75, 1.15, 1.5], (at) => [
    ['sine', 420, 1500, at, 0.36, 0.35],
    ['hiss', 1400, 260, at + 0.36, 0.5, 0.8],
    ['triangle', 2093, 0, at + 0.4, 0.3, 0.3],
    ['triangle', 2637, 0, at + 0.47, 0.35, 0.3],
  ]),
  flutter: again(every(0.3, 9), (at, i) => [
    ['hiss', 700, 280, at, 0.22, 0.45],
    ['sine', [784, 988, 1175, 1568][i % 4], 0, at + 0.05, 0.4, 0.3],
  ]),
  buzz: again(every(0.5, 5, 0.1), (at, i) => [['sawtooth', 210 + (i % 2) * 40, 250 - (i % 2) * 40, at, 0.52, 0.16]]),
  rattle: again(every(0.09, 26), (at, i) => [['square', [830, 990, 740, 1110][i % 4], 600, at, 0.045, 0.2]]),
  meow: [
    ['triangle', 560, 900, 0.1, 0.22, 0.9],
    ['triangle', 900, 480, 0.3, 0.45, 0.9],
    ['triangle', 640, 980, 1.1, 0.16, 0.7],
    ['triangle', 980, 620, 1.25, 0.3, 0.7],
  ],
  bark: again([0.1, 0.38, 1.1, 1.38], (at) => [
    ['sawtooth', 520, 190, at, 0.13, 0.4],
    ['hiss', 900, 400, at, 0.09, 0.6],
  ]),
  howl: [
    ['triangle', 300, 620, 0.4, 0.5, 0.8],
    ['triangle', 620, 640, 0.85, 0.8, 0.9],
    ['triangle', 640, 320, 1.55, 0.7, 0.8],
  ],
  slither: again(every(0.3, 7), (at, i) => [['hiss', i % 2 ? 2600 : 3600, 2200, at, 0.24, 0.35]]),
  growl: [
    ['sawtooth', 95, 80, 0.1, 0.9, 0.3],
    ['sawtooth', 210, 420, 1.0, 0.25, 0.35],
    ['hiss', 500, 160, 1.42, 0.5, 0.9],
  ],
  roar: [
    ['sawtooth', 180, 90, 0.35, 1.3, 0.4],
    ['hiss', 500, 1500, 0.4, 0.7, 1],
    ['hiss', 1500, 300, 1.0, 0.9, 1],
  ],
  boing: again([0.1, 0.68, 1.25, 1.82], (at, i) => [['sine', i % 2 ? 260 : 220, i % 2 ? 760 : 640, at, 0.28, 0.9]]),
  whoosh: [
    ['hiss', 260, 1300, 0.1, 0.9, 1],
    ['hiss', 1300, 400, 0.9, 1, 0.6],
    ['hiss', 400, 1200, 1.8, 0.7, 0.7],
  ],
  jet: [
    ['hiss', 160, 700, 0, 1.2, 1.6],
    ['hiss', 700, 500, 1, 1.2, 1.4],
    ['hiss', 500, 140, 2, 1.2, 1.3],
    ['sawtooth', 60, 130, 0, 1.4, 0.25],
  ],
  skate: [
    ['hiss', 480, 620, 0.45, 1, 0.7],
    ['square', 170, 90, 0.42, 0.06, 0.6],
    ['square', 210, 100, 1.52, 0.06, 0.8],
    ['hiss', 900, 1800, 1.55, 0.5, 0.35],
    ['square', 150, 70, 2.14, 0.08, 0.9],
    ['triangle', 784, 0, 2.2, 0.16],
    ['triangle', 1047, 0, 2.3, 0.18],
    ['triangle', 1319, 0, 2.4, 0.4],
  ],
  snow: [
    ['hiss', 2200, 3200, 0.45, 0.5, 0.6],
    ['hiss', 3200, 2000, 0.95, 0.5, 0.6],
    ['hiss', 700, 1900, 1.5, 0.8, 0.5],
    ['hiss', 1600, 300, 2.34, 0.5, 1],
    ['triangle', 1047, 0, 2.4, 0.18],
    ['triangle', 1568, 0, 2.52, 0.4],
  ],
  clunk: again([0.67, 1.35], (at) => [
    ['sine', 150, 50, at, 0.35, 2],
    ['triangle', 523, 0, at + 0.05, 0.9, 0.5],
    ['triangle', 784, 0, at + 0.1, 0.9, 0.4],
  ]),
  undead: [
    ['hiss', 70, 110, 0.1, 1.6, 2],
    ['hiss', 110, 70, 1.6, 2, 1.6],
    // Earth breaking, once for every hand.
    ...again(
      [0.95, 1.15, 1.3, 1.5, 1.6, 1.8, 2.05],
      (at) =>
        [
          ['hiss', 700, 180, at, 0.2, 1.3],
          ['sine', 130, 55, at, 0.18, 1.1],
        ] as Voice[],
    ),
    // Uuuuugh.
    ['sawtooth', 92, 132, 1.5, 0.7, 0.3],
    ['sawtooth', 132, 84, 2.2, 1, 0.3],
    ['triangle', 185, 262, 2.3, 0.6, 0.45],
    ['triangle', 262, 165, 2.9, 0.9, 0.45],
    ['sawtooth', 104, 74, 3.4, 0.9, 0.25],
    ['hiss', 300, 90, 4.1, 0.6, 1.4],
  ],
  mummies: [
    ['hiss', 80, 150, 0.1, 1.5, 1.6],
    // A snake charmer's tune, over drums.
    ...again(
      every(0.2, 17, 0.55),
      (at, i) =>
        [
          [
            'square',
            293.7 * 2 ** ([0, 1, 4, 5, 4, 1, 0, 1, 4, 5, 7, 8, 7, 5, 4, 1, 0][i] / 12),
            0,
            at,
            i === 16 ? 0.8 : 0.22,
            0.2,
          ],
        ] as Voice[],
    ),
    ...again(every(0.4, 9, 0.55), (at) => [['sine', 150, 60, at, 0.2, 1]] as Voice[]),
    // Sand falling off each of them.
    ...again([0.95, 1.15, 1.2, 1.4, 1.6, 2], (at) => [['hiss', 3400, 1200, at, 0.3, 0.6]] as Voice[]),
    ['hiss', 2600, 500, 4.1, 0.7, 0.9],
  ],
  sleigh: [
    // Her bell, then a tune everybody knows, with harness bells all the way through.
    ...again(
      [0.05, 0.4],
      (at) =>
        [
          ['sine', 1568, 0, at, 0.5, 0.6],
          ['sine', 3951, 0, at, 0.3, 0.25],
        ] as Voice[],
    ),
    ...again(every(0.7, 25, 0.175), (at, i) => [['hiss', 7800, 8200, at, 0.07, i % 2 ? 0.25 : 0.5]] as Voice[]),
    ...again(
      [
        [0, 4],
        [1, 4],
        [2, 4],
        [4, 4],
        [5, 4],
        [6, 4],
        [8, 4],
        [9, 7],
        [10, 0],
        [11.5, 2],
        [12, 4],
      ],
      ([beat, note]) =>
        [
          ['triangle', 523.25 * 2 ** (note / 12), 0, 0.8 + beat * 0.175, beat === 12 ? 0.8 : 0.32, 0.6],
          ['sine', 1046.5 * 2 ** (note / 12), 0, 0.8 + beat * 0.175, 0.3, 0.25],
        ] as Voice[],
    ),
    // Ho, ho, ho!
    ...again(
      [3.55, 3.85, 4.15],
      (at) =>
        [
          ['sawtooth', 165, 118, at, 0.22, 0.35],
          ['triangle', 330, 236, at, 0.22, 0.7],
          ['hiss', 500, 300, at, 0.1, 0.5],
        ] as Voice[],
    ),
    ...again(
      every(4.9, 5, 0.06),
      (at, i) => [['sine', 1046.5 * 1.1225 ** [0, 2, 4, 7, 12][i], 0, at, 0.3, 0.35]] as Voice[],
    ),
  ],
  oops: [
    // Round and round...
    ...again(every(0.35, 9, 0.21), (at, i) => [['sine', 420 + i * 45, 760 + i * 70, at, 0.2, 0.4]] as Voice[]),
    // ...with glass balls landing everywhere...
    ...again(
      every(1.6, 15, 0.09),
      (at, i) => [['sine', [2093, 2637, 1760, 3136, 2349][i % 5], 0, at, 0.16, 0.22]] as Voice[],
    ),
    // ...and an "oo-oops!"
    ['triangle', 660, 700, 2.8, 0.2, 0.9],
    ['sine', 330, 350, 2.8, 0.2, 0.6],
    ['triangle', 560, 430, 3.05, 0.34, 0.9],
    ['sine', 280, 215, 3.05, 0.34, 0.6],
    ['hiss', 5200, 6000, 3.34, 0.16, 0.7],
    ...again(
      every(4.5, 5, 0.06),
      (at, i) => [['sine', 880 * 1.1225 ** [0, 4, 7, 12, 16][i], 0, at, 0.3, 0.4]] as Voice[],
    ),
  ],
  slurp: again(every(0.13, 9, 0.9), (at, i) => [['sine', 320 + i * 40, 520 + i * 60, at, 0.1, 0.7]]),
  creak: [
    ['sawtooth', 130, 240, 0.1, 0.5, 0.2],
    ['hiss', 700, 1600, 0.7, 0.4, 0.8],
    ...again(every(0.16, 7, 0.8), (at) => [['hiss', 1000, 400, at, 0.1, 0.6]] as Voice[]),
  ],
  pop: again([0.3, 0.8, 1.3], (at, i) => [
    ['sine', 320 + i * 90, 1000 + i * 150, at, 0.12, 1.1],
    ['triangle', 1175, 0, at + 0.08, 0.3, 0.4],
  ]),
  maraca: again(every(0.11, 23), (at, i) => [['hiss', 5200, 4200, at, 0.06, i % 4 ? 0.4 : 0.9]]),
  balloon: [
    ['sine', 420, 900, 0.1, 0.48, 0.4],
    ['hiss', 2400, 500, 0.62, 0.14, 2],
    ['square', 300, 80, 0.62, 0.06, 0.7],
    ...again(every(0.09, 6, 0.75), (at, i) => [['triangle', 784 * 1.1225 ** (i * 2), 0, at, 0.3, 0.5]] as Voice[]),
    ['sine', 200, 640, 2.15, 0.5, 0.5],
  ],
  ivy: [
    // Up as it grows, and down again as it goes back.
    ...again(
      every(0.12, 19, 0.5),
      (at, i) =>
        [
          ['triangle', 196 * 1.1225 ** [0, 2, 4, 7, 9][i % 5] * 2 ** Math.floor(i / 5), 0, at, 0.35, 0.4],
          ['hiss', 1800 + i * 90, 1200, at, 0.09, 0.35],
        ] as Voice[],
    ),
    ...again(
      every(0.11, 19, 3.65),
      (at, i) =>
        [
          ['triangle', 196 * 1.1225 ** [0, 2, 4, 7, 9][(18 - i) % 5] * 2 ** Math.floor((18 - i) / 5), 0, at, 0.3, 0.4],
          ['hiss', 1200, 1800 + (18 - i) * 90, at, 0.09, 0.35],
        ] as Voice[],
    ),
    ['sine', 300, 110, 5.55, 0.25, 1.2],
  ],
  thunder: [
    ['hiss', 90, 130, 0, 0.6, 0.9],
    ...again(
      [0.59, 1.85],
      (at) =>
        [
          ['hiss', 3200, 500, at, 0.18, 1.8],
          ['hiss', 900, 90, at + 0.06, 0.9, 1.8],
          ['hiss', 130, 60, at + 0.2, 1.7, 2.4],
          ['sine', 90, 36, at, 0.9, 1.6],
        ] as Voice[],
    ),
    // Splinters.
    ...again(
      every(0.075, 30, 0.65),
      (at, i) =>
        [
          ['hiss', 2400 + ((i * 731) % 2600), 1400, at, 0.035, 0.5],
          ['sawtooth', i % 2 ? 900 : 620, 260, at, 0.03, 0.12],
        ] as Voice[],
    ),
  ],
  windup: [
    ...again(every(0.09, 13), (at) => [['square', 1500, 700, at, 0.03, 0.25]] as Voice[]),
    ...again(
      every(0.144, 12, 1.33),
      (at, i) =>
        [
          ['sine', [1319, 1175, 1319, 1568, 1319, 1047, 1175, 988, 1175, 1319, 1047, 1047][i], 0, at, 0.4, 0.7],
          ['square', 900, 700, at, 0.02, 0.15],
        ] as Voice[],
    ),
    ['sine', 1047, 0, 3.1, 0.6, 0.6],
  ],
  bubbles: again(every(0.17, 14), (at, i) => [
    ['sine', 300 + ((i * 137) % 400), 700 + ((i * 211) % 700), at, 0.12, 0.6],
  ]),
  poof: [
    ['hiss', 900, 200, 0.15, 0.5, 1.2],
    ...again(every(0.22, 9, 0.5), (at) => [['hiss', 800, 350, at, 0.13, 0.5]] as Voice[]),
    ['hiss', 900, 200, 2.55, 0.5, 1.2],
    ['triangle', 784, 0, 2.75, 0.5, 0.6],
  ],
} satisfies Record<string, Voice[]>;
export type TrickSound = keyof typeof TRICK_SOUNDS;

/** What can be switched on and off. */
export type SoundKind = 'music' | 'effects';
const KEYS: Record<SoundKind, string> = { music: 'dress-up-dolls:music', effects: 'dress-up-dolls:effects' };
/** From when there was one switch for both. */
const OLD_KEY = 'dress-up-dolls:sound';

let audio: AudioContext | undefined;
const on: Record<SoundKind, boolean> = { music: false, effects: false };
try {
  for (const kind of ['music', 'effects'] as const)
    on[kind] = (localStorage.getItem(KEYS[kind]) ?? localStorage.getItem(OLD_KEY)) === 'on';
} catch {
  // No storage: sound just starts off every time.
}

export const soundsOn = () => ({ ...on });

/** Where she is standing, for the music. */
let place = '';
/** Browsers only allow sound that a person started, so call this from a tap. */
function wake(): AudioContext {
  audio ??= new AudioContext();
  if (audio.state !== 'running' && !document.hidden) void audio.resume();
  return audio;
}
/** Play the music that goes with a place, once it is switched on. */
export function setPlace(id: string) {
  place = id;
  // Before the first tap there is nothing to play it on yet.
  if (on.music && audio) playTune(audio, place);
}
// The first tap after opening the game starts the music, if it was left on.
window.addEventListener('click', () => {
  if (!on.music) return;
  try {
    playTune(wake(), place);
  } catch {
    // Sound is a nicety; never let it break a tap.
  }
});
// Quiet when the game is put away, and carry on when it comes back.
document.addEventListener('visibilitychange', () => {
  if (!audio) return;
  if (document.hidden) void audio.suspend();
  else if (on.music || on.effects) void audio.resume();
});

/** Call from a tap, like `play`. */
export function setSound(kind: SoundKind, value: boolean) {
  on[kind] = value;
  if (kind === 'music') {
    try {
      if (value) playTune(wake(), place);
      else if (audio) playTune(audio, null);
    } catch {
      // Sound is a nicety; never let it break a tap.
    }
  }
  try {
    localStorage.setItem(KEYS[kind], value ? 'on' : 'off');
  } catch {
    // Not remembered, still works.
  }
}

/** Call from a tap: browsers only allow sound that a person started. */
export function play(name: keyof typeof SOUNDS) {
  if (!on.effects) return;
  try {
    const audio = wake();
    const now = audio.currentTime + 0.01;
    for (const [hz, start, length] of SOUNDS[name]) {
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.type = 'triangle';
      tone.frequency.value = hz;
      // Quick soft start, then fade like a xylophone.
      volume.gain.setValueAtTime(0.0001, now + start);
      volume.gain.exponentialRampToValueAtTime(VOLUME, now + start + 0.012);
      volume.gain.exponentialRampToValueAtTime(0.0001, now + start + length);
      tone.connect(volume).connect(audio.destination);
      tone.start(now + start);
      tone.stop(now + start + length + 0.02);
    }
  } catch {
    // Sound is a nicety; never let it break a tap.
  }
}

let noise: AudioBuffer | undefined;
/** The sound of a trick. Call from a tap, like `play`. */
export function playTrick(name: TrickSound) {
  if (!on.effects) return;
  try {
    const audio = wake();
    if (!noise) {
      noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
      const wave = noise.getChannelData(0);
      for (let i = 0; i < wave.length; i++) wave[i] = Math.random() * 2 - 1;
    }
    const now = audio.currentTime + 0.01;
    for (const [wave, from, to, start, length, loud = 1] of TRICK_SOUNDS[name] as Voice[]) {
      const at = now + start;
      const volume = audio.createGain();
      const slide = (pitch: AudioParam) => {
        pitch.setValueAtTime(from, at);
        if (to) pitch.exponentialRampToValueAtTime(to, at + length);
      };
      let voice: AudioScheduledSourceNode;
      if (wave === 'hiss') {
        const source = new AudioBufferSourceNode(audio, { buffer: noise, loop: true });
        const band = new BiquadFilterNode(audio, { type: 'bandpass', Q: 1.1 });
        slide(band.frequency);
        source.connect(band).connect(volume);
        voice = source;
      } else {
        const tone = new OscillatorNode(audio, { type: wave });
        slide(tone.frequency);
        tone.connect(volume);
        voice = tone;
      }
      volume.gain.setValueAtTime(0.0001, at);
      volume.gain.exponentialRampToValueAtTime(VOLUME * loud, at + Math.min(0.03, length / 4));
      volume.gain.exponentialRampToValueAtTime(0.0001, at + length);
      volume.connect(audio.destination);
      voice.start(at);
      voice.stop(at + length + 0.02);
    }
  } catch {
    // Sound is a nicety; never let it break a tap.
  }
}
