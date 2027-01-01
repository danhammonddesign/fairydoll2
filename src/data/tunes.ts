import type { Instrument, Weather } from '../instruments';

// A tune for every place, written out as text.
//
// Notes are separated by spaces: `A4` is a note, `-` a rest, `x` a hit on a drum and
// `C4+E4` two at once. They last as long as the part's `step`, or `A4:2` for two
// beats. Bar lines are only there to read by. Every part goes round and round, so
// each has to fit a whole number of times into the longest one.

export interface Part {
  by: Instrument;
  vol: number;
  notes: string;
  /** Beats for a note that doesn't say. */
  step?: number;
}
export interface Tune {
  /** Beats a minute. */
  speed: number;
  parts: Part[];
  weather?: Weather;
  /** How much of the hall you hear, 0 to 1. */
  echo?: number;
  /** Evens the places out, so that none is louder than the others. */
  level?: number;
  /** How many beats its recording goes on for: the tune on real instruments, made by tools/music. */
  recorded?: number;
}

const STEPS: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const CHORDS: Record<string, number[]> = {
  '': [0, 4, 7],
  m: [0, 3, 7],
  '7': [0, 4, 7, 10],
  m7: [0, 3, 7, 10],
  maj7: [0, 4, 7, 11],
};
/** Middle C is 60. */
export function pitch(name: string): number {
  const [, letter, bend, octave] = /^([A-G])([#b]?)(\d)$/.exec(name)!;
  return STEPS[letter] + (bend === '#' ? 1 : bend === 'b' ? -1 : 0) + 12 * (+octave + 1);
}
const nameOf = (n: number) => NAMES[n % 12] + (Math.floor(n / 12) - 1);

/**
 * Play each chord in turn with the same pattern. The numbers pick notes from the
 * bottom of the chord up: in C, 0 is C, 1 is E, 2 is G, 3 is the next C. `low` is the
 * lowest note a chord may start on.
 */
const comp = (chords: string, pattern: string, low = 'C3') =>
  chords
    .split(' ')
    .map((chord) => {
      const [, root, kind] = /^([A-G][#b]?)(.*)$/.exec(chord)!;
      const floor = pitch(low);
      const base = floor + ((((pitch(root + '4') - floor) % 12) + 12) % 12);
      const tones = CHORDS[kind];
      const note = (i: number) => nameOf(base + tones[i % tones.length] + 12 * Math.floor(i / tones.length));
      return pattern
        .split(' ')
        .map((word) => {
          const [picks, length] = word.split(':');
          const names =
            picks === '-'
              ? '-'
              : picks
                  .split('+')
                  .map((i) => note(+i))
                  .join('+');
          return length ? `${names}:${length}` : names;
        })
        .join(' ');
    })
    .join(' | ');

export const TUNES: Record<string, Tune> = {
  /** A music box, half asleep. */
  plain: {
    speed: 96,
    recorded: 96,
    level: 0.7,
    echo: 0.5,
    parts: [
      {
        by: 'musicBox',
        vol: 0.3,
        notes: `E5:2 G5 | A5:2 E5 | F5 A5 C6 | B5:2 - | G5:2 E5 | G5 B5:2 | A5 G5 F5 | D5:2 - |
          E5 G5 C6 | C6:2 A5 | A5 F5 A5 | G5:2 D5 | E5 C5 E5 | G5:2 E5 | F5 G5 A5 | G5:3`,
      },
      { by: 'harp', vol: 0.22, step: 0.5, notes: comp('C Am F G C Em F G', '0 2 3 4 3 2') },
      { by: 'strings', vol: 0.05, notes: comp('C Am F G C Em F G', '3+4+5:3') },
    ],
  },
  /** The old Minuet in G by Petzold, for dancing at court. */
  castle: {
    speed: 112,
    recorded: 96,
    level: 1.33,
    echo: 0.45,
    parts: [
      {
        by: 'harpsichord',
        vol: 0.32,
        notes: `D5 G4:.5 A4:.5 B4:.5 C5:.5 | D5 G4 G4 | E5 C5:.5 D5:.5 E5:.5 F#5:.5 | G5 G4 G4 |
          C5 D5:.5 C5:.5 B4:.5 A4:.5 | B4 C5:.5 B4:.5 A4:.5 G4:.5 | F#4 G4:.5 A4:.5 B4:.5 G4:.5 | A4:3 |
          D5 G4:.5 A4:.5 B4:.5 C5:.5 | D5 G4 G4 | E5 C5:.5 D5:.5 E5:.5 F#5:.5 | G5 G4 G4 |
          C5 D5:.5 C5:.5 B4:.5 A4:.5 | B4 C5:.5 B4:.5 A4:.5 G4:.5 | A4 B4:.5 A4:.5 G4:.5 F#4:.5 | G4:3`,
      },
      {
        by: 'flute',
        vol: 0.1,
        notes: `-:24 | B5:3 | B5:2 D6 | C6:3 | B5:3 | A5:3 | G5:3 | F#5:3 | G5:3`,
      },
      { by: 'strings', vol: 0.045, notes: comp('G G C G Am G D D G G C G Am G D G', '1+2+3:3') },
      { by: 'pizzicato', vol: 0.24, notes: comp('G G C G Am G D D G G C G Am G D G', '0 2 3', 'G2') },
    ],
  },
  beach: {
    speed: 108,
    recorded: 96,
    weather: 'waves',
    level: 1.03,
    echo: 0.25,
    parts: [
      {
        by: 'steelDrum',
        vol: 0.17,
        notes: `G4:.5 C5:.5 E5 D5:.5 C5:.5 E5 | A4:.5 C5:.5 E5 D5:.5 C5:.5 A4 | A4:.5 C5:.5 F5 E5:.5 C5:.5 A4 | B4 D5 G4:2 |
          E5 G5:.5 E5:.5 C5 E5 | A5 G5:.5 E5:.5 C5:2 | F5 E5:.5 C5:.5 A4 C5 | D5 B4:.5 D5:.5 G4:2`,
      },
      { by: 'ukulele', vol: 0.13, notes: comp('C Am F G', '0 1+2+3:.5 1+2+3 1+2+3:.5 1+2+3', 'G3') },
      { by: 'bass', vol: 0.2, notes: comp('C Am F G', '0:1.5 0:.5 2 2', 'E2') },
      { by: 'shaker', vol: 0.06, step: 0.5, notes: 'x x x x' },
    ],
  },
  forest: {
    speed: 74,
    recorded: 64,
    weather: 'wind',
    level: 0.52,
    echo: 0.7,
    parts: [
      {
        by: 'flute',
        vol: 0.17,
        notes: `A4:3 D5 | E5:1.5 C5:.5 G4:2 | B4:1.5 D5:.5 G5:2 | F5 E5 D5:2 |
          A5:3 G5 | F5:1.5 A5:.5 C5:2 | E5 D5 C5 G4 | D5:4`,
      },
      { by: 'harp', vol: 0.24, step: 0.5, notes: comp('Dm C G Dm Dm F C Dm', '0 2 3 4 5 4 3 2') },
      { by: 'strings', vol: 0.045, notes: comp('Dm C G Dm Dm F C Dm', '0+2+4:4') },
      { by: 'bird', vol: 0.025, notes: '-:6 x:5 x:5' },
    ],
  },
  /** Hop, hop. */
  garden: {
    speed: 126,
    recorded: 96,
    level: 0.75,
    echo: 0.25,
    parts: [
      {
        by: 'whistle',
        vol: 0.13,
        notes: `C5:.5 F5:.5 A5 G5:.5 F5:.5 A5 | Bb5 A5:.5 G5:.5 F5 D5 | C5:.5 F5:.5 A5 G5:.5 F5:.5 C5 | E5 G5 C5:2 |
          A5:.5 A5:.5 C6 A5 F5 | D6 Bb5:.5 A5:.5 F5:2 | E5:.5 F5:.5 G5 Bb5 E5 | F5:2 -:2`,
      },
      { by: 'pizzicato', vol: 0.32, notes: comp('F Bb F C F Bb C F', '0 2+3+4 2 2+3+4', 'C3') },
      { by: 'xylophone', vol: 0.06, step: 0.5, notes: comp('F Bb F C F Bb C F', '- 5 - 4 - 5 - 6') },
      { by: 'shaker', vol: 0.04, notes: '- x' },
      { by: 'bird', vol: 0.03, notes: '-:11 x:5' },
    ],
  },
  sea: {
    speed: 66,
    recorded: 64,
    weather: 'waves',
    level: 1.48,
    echo: 0.8,
    parts: [
      {
        by: 'celesta',
        vol: 0.17,
        notes: `E6 C6 A5:2 | - D6 B5:2 | A5 C6 F6:2 | - G5 B5 D6 | C6:2 E6 G5 | - B5 G5 E5 | A5 E6 C6:2 | B5:4`,
      },
      { by: 'harp', vol: 0.12, step: 0.5, notes: comp('Fmaj7 Em7 Fmaj7 G Am7 Em7 Fmaj7 G', '0 2 3 4 5 4 3 2', 'E3') },
      { by: 'choir', vol: 0.05, notes: comp('Fmaj7 Em7 Fmaj7 G Am7 Em7 Fmaj7 G', '0+1+2:4', 'E3') },
      { by: 'bubble', vol: 0.05, notes: '-:3 x:5' },
    ],
  },
  /** A waltz for snowflakes. */
  snow: {
    speed: 108,
    recorded: 96,
    level: 0.92,
    echo: 0.55,
    parts: [
      {
        by: 'celesta',
        vol: 0.22,
        notes: `A5:2 E5 | F5:2 A5 | G5 E5 C5 | B4 E5 G#5 | A5:2 C6 | A5 F5 C5 | B5 G#5 E5 | A5:3 |
          E5:2 G5 | D5:2 G5 | C5 E5 A5 | B5 G5 E5 | F5 A5 C6 | G5 E5 C5 | E5 G#5 B5 | A5:3`,
      },
      { by: 'pizzicato', vol: 0.26, notes: comp('Am F C E Am F E Am C G Am Em F C E Am', '0 2+3 2+3', 'E2') },
      { by: 'strings', vol: 0.045, notes: comp('Am F C E Am F E Am C G Am Em F C E Am', '3+4+5:3', 'E2') },
      { by: 'sleighBells', vol: 0.03, notes: 'x x:.5 x:.5 x' },
    ],
  },
  /** Jingle Bells (James Pierpont, 1857), and then Deck the Halls (from Wales, and older still). */
  xmas: {
    speed: 152,
    recorded: 128,
    echo: 0.35,
    level: 0.79,
    parts: [
      {
        by: 'celesta',
        vol: 0.2,
        notes: `B4 B4 B4:2 | B4 B4 B4:2 | B4 D5 G4:1.5 A4:.5 | B4:4 | C5 C5 C5:1.5 C5:.5 | C5 B4 B4 B4:.5 B4:.5 | B4 A4 A4 B4 | A4:2 D5:2 |
          B4 B4 B4:2 | B4 B4 B4:2 | B4 D5 G4:1.5 A4:.5 | B4:4 | C5 C5 C5:1.5 C5:.5 | C5 B4 B4 B4:.5 B4:.5 | D5 D5 C5 A4 | G4:4 |
          D5:1.5 C5:.5 B4 A4 | G4 A4 B4 G4 | A4:.5 B4:.5 C5:.5 A4:.5 B4:1.5 A4:.5 | G4 F#4 G4:2 |
          D5:1.5 C5:.5 B4 A4 | G4 A4 B4 G4 | A4:.5 B4:.5 C5:.5 A4:.5 B4:1.5 A4:.5 | G4 F#4 G4:2 |
          A4:1.5 B4:.5 C5 A4 | B4:1.5 C5:.5 D5 A4 | B4:.5 C#5:.5 D5 E5:.5 F#5:.5 G5 | F#5 E5 D5:2 |
          D5:1.5 C5:.5 B4 A4 | G4 A4 B4 G4 | E5:.5 E5:.5 E5:.5 E5:.5 D5:1.5 C5:.5 | B4 A4 G4:2`,
      },
      {
        by: 'pizzicato',
        vol: 0.22,
        notes: comp(
          'G G G G G G G G C C G G A7 A7 D D7 G G G G G G G G C C G G D7 D7 G G G G G G D7 G D7 G G G G G D7 G D7 G D D7 G D G A7 D D7 G G G G C G D7 G',
          '0 1+2',
          'G2',
        ),
      },
      { by: 'sleighBells', vol: 0.045, notes: 'x x:.5 x:.5' },
    ],
  },
  /** Late, slow and jazzy. */
  night: {
    speed: 84,
    recorded: 64,
    level: 1.08,
    echo: 0.4,
    parts: [
      {
        by: 'electricPiano',
        vol: 0.15,
        notes: `A5:1.5 F5:.5 D5 C5 | B4:1.5 D5:.5 F5:2 | E5:1.5 G5:.5 B5 G5 | E5:2 C5 E5 |
          F5 A5:.5 C6:.5 A5:2 | F5 D5:.5 B4:.5 G4:2 | G4:.5 B4:.5 D5 E5:2 | E5:.5 G5:.5 A5:3`,
      },
      { by: 'electricPiano', vol: 0.07, notes: comp('Dm7 G7 Cmaj7 Am7', '1+2+3:1.5 1+2+3:2.5', 'G3') },
      { by: 'bass', vol: 0.24, notes: comp('Dm7 G7 Cmaj7 Am7', '0:1.5 0:.5 2 3', 'E2') },
      { by: 'brush', vol: 0.05, step: 0.5, notes: '- x:.75 x:.25 x - x:.75 x:.25 x' },
      { by: 'kick', vol: 0.22, notes: 'x:1.5 x:2.5' },
    ],
  },
  rainbow: {
    speed: 120,
    recorded: 96,
    level: 0.74,
    echo: 0.3,
    parts: [
      {
        by: 'musicBox',
        vol: 0.24,
        notes: `F#5 A5 D6:2 | C#6 A5 E5:2 | D5 F#5 B5:2 | B5 A5 G5:2 |
          F#5:.5 G5:.5 A5 D6 A5 | E5 A5 C#6:2 | B5:.5 D6:.5 B5 G5:2 | A5:2 E5 C#5`,
      },
      { by: 'marimba', vol: 0.15, step: 0.5, notes: comp('D A Bm G D A G A', '0 2 3 4 3 2 4 3', 'A3') },
      { by: 'bass', vol: 0.2, notes: comp('D A Bm G D A G A', '0 0 2 0', 'E2') },
      { by: 'clap', vol: 0.05, notes: '- x' },
    ],
  },
  /** Oom-pah, for a wobbly jelly. */
  candy: {
    speed: 132,
    recorded: 96,
    level: 1.47,
    echo: 0.2,
    parts: [
      {
        by: 'xylophone',
        vol: 0.18,
        notes: `G5:.5 E5:.5 G5:.5 E5:.5 C6 G5 | E5:.5 C5:.5 E5:.5 G5:.5 E5:2 | F5:.5 A5:.5 C6:.5 A5:.5 F5 A5 | G5:.5 B5:.5 D6 B5:2 |
          C6:.5 G5:.5 E5:.5 G5:.5 C6 E5 | A5:.5 F5:.5 C5:.5 F5:.5 A5 C6 | B5:.5 G5:.5 A5:.5 B5:.5 D6 B5 | C6 G5 C6:2`,
      },
      { by: 'tuba', vol: 0.24, notes: comp('C C F G C F G C', '0 - 2 -', 'G2') },
      { by: 'ukulele', vol: 0.13, notes: comp('C C F G C F G C', '- 1+2+3 - 1+2+3', 'G3') },
      { by: 'woodblock', vol: 0.06, notes: 'A5 - E5 -' },
    ],
  },
  /** Brahms' Lullaby. */
  bedroom: {
    speed: 78,
    recorded: 96,
    level: 0.71,
    echo: 0.45,
    parts: [
      {
        by: 'musicBox',
        vol: 0.28,
        notes: `G5:2 E5:.5 E5:.5 | G5:2 E5:.5 G5:.5 | C6 B5:1.5 A5:.5 | A5 G5 D5:.5 E5:.5 | F5 D5 D5:.5 E5:.5 | F5:2 D5:.5 F5:.5 |
          B5:.5 A5:.5 G5 B5 | C6:2 C5:.5 C5:.5 | C6:2 A5:.5 F5:.5 | G5:2 E5:.5 C5:.5 | F5 G5 A5 | G5:2 C5:.5 C5:.5 |
          C6:2 A5:.5 F5:.5 | G5:2 E5:.5 C5:.5 | F5 E5 D5 | C5:2 E5:.5 E5:.5`,
      },
      { by: 'harp', vol: 0.24, notes: comp('C C F C G G G C F C F C F C G C', '0 2 3', 'F2') },
      { by: 'strings', vol: 0.035, notes: comp('C C F C G G G C F C F C F C G C', '3+4+5:3', 'F2') },
    ],
  },
  /** Curtain up! */
  theatre: {
    speed: 138,
    recorded: 96,
    level: 0.92,
    echo: 0.3,
    parts: [
      {
        by: 'clarinet',
        vol: 0.1,
        notes: `E5:.5 G5:.5 C6 B5:.5 A5:.5 G5 | G5:.5 E5:.5 C#5 E5 A5 | F#5:.5 A5:.5 D6 C6:.5 A5:.5 F#5 | G5 B5:.5 D6:.5 F5:2 |
          C6:.5 B5:.5 C6 G5 E5 | C#6:.5 B5:.5 A5 G5 E5 | D6 A5:.5 F#5:.5 A5 C6 | B5 G5 C6:2`,
      },
      { by: 'tuba', vol: 0.22, notes: comp('C A7 D7 G7', '0 - 2 -', 'G2') },
      { by: 'piano', vol: 0.08, notes: comp('C A7 D7 G7', '- 1+2+3 - 1+2+3', 'G3') },
      { by: 'brush', vol: 0.05, notes: 'x x:.66 x:.34 x x:.66 x:.34' },
      { by: 'clap', vol: 0.04, notes: '- x' },
    ],
  },
  city: {
    speed: 116,
    recorded: 96,
    level: 0.9,
    echo: 0.2,
    parts: [
      {
        by: 'whistle',
        vol: 0.12,
        notes: `D5:.5 G5:.5 B5 A5:.5 G5:.5 B5 | A5:1.5 F#5:.5 D5:2 | E5:.5 G5:.5 B5 A5:.5 G5:.5 E5 | C5:.5 E5:.5 G5:3 |
          B5:.5 B5:.5 B5 D6 B5 | A5 F#5:.5 A5:.5 D5:2 | G5:.5 E5:.5 G5 B5 G5 | E5 G5:.5 E5:.5 C5:2`,
      },
      { by: 'ukulele', vol: 0.14, notes: comp('G D Em C', '0 1+2+3:.5 1+2+3 1+2+3:.5 1+2+3', 'G3') },
      { by: 'bass', vol: 0.22, notes: comp('G D Em C', '0:1.5 0:.5 2 0', 'E2') },
      { by: 'kick', vol: 0.24, notes: 'x - x:.5 x:.5 -' },
      { by: 'clap', vol: 0.07, notes: '- x' },
      { by: 'shaker', vol: 0.04, step: 0.5, notes: 'x x' },
    ],
  },
  /** Sakura Sakura, the old song about cherry blossom, on a koto. */
  japan: {
    speed: 74,
    recorded: 56,
    level: 1.03,
    echo: 0.6,
    parts: [
      {
        by: 'koto',
        vol: 0.46,
        notes: `A4 A4 B4:2 | A4 A4 B4:2 | A4 B4 C5 B4 | A4 B4:.5 A4:.5 F4:2 | E4 C4 E4 F4 | E4 E4:.5 C4:.5 B3:2 |
          A4 B4 C5 B4 | A4 B4:.5 A4:.5 F4:2 | E4 C4 E4 F4 | E4 E4:.5 C4:.5 B3:2 | A4 A4 B4:2 | A4 A4 B4:2 |
          E4 F4 B4:.5 A4:.5 F4 | E4:4`,
      },
      {
        by: 'koto',
        vol: 0.18,
        notes: `A2 E3 A3 E3 | A2 E3 A3 E3 | A2 E3 A3 E3 | F2 C3 F3 C3 | A2 E3 A3 E3 | E2 B2 E3 B2 |
          A2 E3 A3 E3 | F2 C3 F3 C3 | A2 E3 A3 E3 | E2 B2 E3 B2 | A2 E3 A3 E3 | A2 E3 A3 E3 |
          D3 A3 F3 A3 | E2 B2 E3 B3:.5 E4:.5`,
      },
      {
        by: 'shakuhachi',
        vol: 0.06,
        notes: `-:8 | E5:4 | C5:4 | -:4 | B4:4 | E5:4 | C5:4 | -:4 | B4:4 | -:8 | A4:4 | E5:4`,
      },
      { by: 'taiko', vol: 0.2, notes: 'x:7 x:.5 x:.5' },
      { by: 'woodblock', vol: 0.05, notes: '-:3 D5:4 D5' },
    ],
  },
  /** Jasmine Flower, the old Chinese folk song, on a guzheng. */
  hongkong: {
    speed: 88,
    recorded: 112,
    level: 1.61,
    echo: 0.45,
    parts: [
      {
        by: 'guzheng',
        vol: 0.44,
        notes: `E5 E5:.5 G5:.5 A5:.5 C6:.5 C6:.5 A5:.5 | G5 G5:.5 A5:.5 G5:2 | E5 E5:.5 G5:.5 A5:.5 C6:.5 C6:.5 A5:.5 | G5 G5:.5 A5:.5 G5:2 |
          G5 G5 G5 E5:.5 G5:.5 | A5 A5 G5:2 | E5 D5:.5 E5:.5 G5 E5:.5 D5:.5 | C5 C5:.5 D5:.5 C5:2 |
          E5:.5 D5:.5 C5:.5 E5:.5 D5:1.5 E5:.5 | G5 A5:.5 C6:.5 G5:2 | D5 E5:.5 G5:.5 D5:.5 E5:.5 C5:.5 A4:.5 | G4:2 A4 C5 |
          D5:1.5 E5:.5 C5:.5 D5:.5 C5:.5 A4:.5 | G4:4`,
      },
      {
        by: 'flute',
        vol: 0.055,
        notes: `-:16 | G5:4 | A5:2 G5:2 | -:8 | A5:2 D6:2 | C6:4 | D6:4 | C6:3 A5 | A5:2 E5:2 | D5:2 G5:2`,
      },
      {
        by: 'guzheng',
        vol: 0.11,
        step: 0.5,
        notes: comp('C C C C C F C C Am C G C Am G', '0 2 3 5 3 2 3 5', 'F2'),
      },
      { by: 'woodblock', vol: 0.05, notes: 'G5 - D5:.5 D5:.5 -' },
      { by: 'gong', vol: 0.05, notes: 'C3:28' },
      { by: 'taiko', vol: 0.1, notes: 'x -' },
    ],
  },
  /** An oud and a reed flute, walking pace for a camel. */
  egypt: {
    speed: 98,
    recorded: 96,
    echo: 0.45,
    level: 1.3,
    parts: [
      {
        by: 'oud',
        vol: 0.4,
        notes: `E5 F5:.5 E5:.5 D5 E5 | F5:.5 G#5:.5 F5:.5 E5:.5 E5:2 | B5 A5:.5 G#5:.5 A5 G#5 | F5:.5 G#5:.5 F5:.5 E5:.5 E5:2 |
          B5:.5 C6:.5 B5 A5:.5 G#5:.5 A5 | G#5:.5 A5:.5 G#5:.5 F5:.5 E5:2 | D5:.5 E5:.5 F5 E5:.5 D5:.5 C5 | B4:.5 D5:.5 F5:.5 D5:.5 E5:2`,
      },
      {
        by: 'oud',
        vol: 0.2,
        notes: `E3 B3:.5 E3:.5 E3 B3 | E3 B3:.5 E3:.5 E3 B3 | E3 B3:.5 E3:.5 E3 B3 | E3 B3:.5 E3:.5 E3 B3 |
          E3 B3:.5 E3:.5 E3 B3 | E3 B3:.5 E3:.5 E3 B3 | D3 A3:.5 D3:.5 D3 A3 | E3 B3:.5 E3:.5 E3 B3`,
      },
      { by: 'shakuhachi', vol: 0.06, notes: '-:12 | B5:2 G#5:2 | E5:4 | -:4 | A5:3 F5 | G#5:4' },
      { by: 'taiko', vol: 0.2, step: 0.5, notes: 'x - - - x - - -' },
      { by: 'clap', vol: 0.07, step: 0.5, notes: '- x - x - - x -' },
      { by: 'sleighBells', vol: 0.02, notes: '- x' },
    ],
  },
  /** The Dance of the Sugar Plum Fairy opens, from Tchaikovsky's Nutcracker, then the soldiers march. */
  toybox: {
    speed: 84,
    recorded: 64,
    echo: 0.4,
    level: 1,
    parts: [
      {
        by: 'celesta',
        vol: 0.16,
        step: 0.25,
        notes: `-:1.5 G6 E6 | G6:.5 F#6:.5 D#6:.5 E6:.5 | D6 D6 D6:.5 C#6 C#6 C#6:.5 | C6 C6 C6:.5 B5 E6 C6 E6 |
          B5:1.5 G6 E6 | G6:.5 F#6:.5 D#6:.5 E6:.5 | D6 D6 D6:.5 C#6 C#6 C#6:.5 | C6 C6 C6:.5 B5 E6 C6 E6 |
          B5:.5 G5 G5 B5:.5 D6:.5 | E6:.5 D6 C6 B5:1 | C6:.5 A5 A5 C6:.5 E6:.5 | D6:.5 C6 B5 A5:1 |
          B5:.5 G5 G5 B5:.5 D6:.5 | E6:.5 F#6 G6 E6:1 | F#6:.5 E6 D#6 F#6:.5 A5:.5 | B5:2`,
      },
      {
        by: 'pizzicato',
        vol: 0.2,
        notes: comp(
          'Em Em Em B7 G A7 Am Em Em Em Em B7 G A7 Am Em G G C G Am Am D7 D7 G G C Em B7 B7 Em B7',
          '0:.5 1+2:.5',
          'E3',
        ),
      },
      {
        by: 'brass',
        vol: 0.09,
        notes:
          '-:16 | D4:.5 D4:.25 D4:.25 G4 | C4 D4 | E4:.5 E4:.25 E4:.25 A4 | F#4 D4 | D4:.5 D4:.25 D4:.25 G4 | C4 E4 | D#4 F#4 | E4 D#4',
      },
      {
        by: 'brush',
        vol: 0.12,
        notes:
          '-:16 | x:.5 x:.25 x:.25 x x:.5 x:.25 x:.25 x x:.5 x:.25 x:.25 x x:.5 x:.25 x:.25 x x:.5 x:.25 x:.25 x x:.5 x:.25 x:.25 x x:.5 x:.25 x:.25 x x x',
      },
      { by: 'sleighBells', vol: 0.03, notes: 'x' },
    ],
  },
  /** On tiptoe, looking over your shoulder. */
  village: {
    speed: 112,
    recorded: 96,
    level: 1.47,
    echo: 0.45,
    parts: [
      {
        by: 'xylophone',
        vol: 0.16,
        notes: `E5:.5 -:.5 G5:.5 -:.5 F#5:.5 E5:.5 D#5 | E5:.5 F#5:.5 G5 B5:2 | E5:.5 -:.5 C6:.5 -:.5 B5:.5 G5:.5 E5 | D#5:.5 F#5:.5 A5 F#5:2 |
          B5:.5 -:.5 G5:.5 -:.5 F#5:.5 G5:.5 E5 | G5:.5 F#5:.5 E5 B4:2 | C5:.5 E5:.5 A5 G5:.5 E5:.5 C5 | B4:.5 D#5:.5 F#5 B4:2`,
      },
      { by: 'bassoon', vol: 0.2, notes: comp('Em Em C B7 Em Em Am B7', '0 - 2 -', 'B2') },
      { by: 'pizzicato', vol: 0.2, notes: comp('Em Em C B7 Em Em Am B7', '- 1+2+3 - 1+2+3', 'B3') },
      { by: 'theremin', vol: 0.045, notes: '-:12 | F#5:2 B5:2 | -:12 | A5:2 F#5:2' },
      { by: 'woodblock', vol: 0.06, notes: 'E5 B4' },
    ],
  },
  /** Wind, an organ, a bell far away, and somebody going "ooo". */
  cemetery: {
    speed: 60,
    recorded: 64,
    weather: 'wind',
    level: 0.81,
    echo: 0.9,
    parts: [
      {
        by: 'theremin',
        vol: 0.12,
        notes: `G5:3 Eb5 | C5:4 | C5:2 Eb5:2 | D5:3 B4 | Eb5:2 G5:2 | Ab5:3 F5 | D5:2 B4:2 | C5:4`,
      },
      { by: 'organ', vol: 0.055, notes: comp('Cm Cm Ab G Cm Fm G Cm', '0+2+3+4:4', 'F2') },
      { by: 'churchBell', vol: 0.06, notes: 'C4:16' },
      {
        by: 'musicBox',
        vol: 0.07,
        step: 0.5,
        notes: '-:6 G6 Ab6 G6:1 | -:6 D6 Eb6 D6:1 | -:6 C6 Db6 C6:1 | -:6 G6 Eb6 C6:1',
      },
    ],
  },
  /** Chasing a ball. */
  park: {
    speed: 132,
    recorded: 96,
    level: 0.87,
    echo: 0.15,
    parts: [
      {
        by: 'whistle',
        vol: 0.12,
        notes: `D5 B4:.5 D5:.5 G5 D5 | B4:.5 C5:.5 D5 B4:2 | E5 C5:.5 E5:.5 G5 E5 | D5:.5 E5:.5 D5 B4:2 |
          G5 G5:.5 A5:.5 B5 G5 | E5:.5 G5:.5 B5 E5:2 | F#5 A5:.5 F#5:.5 D5 A4 | G4 B4 G5:2`,
      },
      { by: 'banjo', vol: 0.17, step: 0.5, notes: comp('G G C G G Em D G', '0 2 3 4 2 3 4 2', 'G3') },
      { by: 'tuba', vol: 0.22, notes: comp('G G C G G Em D G', '0 - 2 -', 'G2') },
      { by: 'clap', vol: 0.05, notes: '- x' },
      { by: 'woodblock', vol: 0.05, step: 0.5, notes: 'G5 - D5 D5' },
    ],
  },
  hills: {
    speed: 90,
    recorded: 96,
    level: 1.14,
    echo: 0.7,
    parts: [
      {
        by: 'celesta',
        vol: 0.2,
        notes: `F#5:3 | E5:3 | D5:3 | C#5:3 | B4:3 | A4:3 | B4:3 | C#5:3 |
          F#5 A5 D6 | C#6:2 A5 | B5 F#5 D5 | A5:2 F#5 | G5 B5 D6 | A5:2 F#5 | G5 D5 B4 | A5:2 E5`,
      },
      { by: 'harp', vol: 0.16, step: 0.5, notes: comp('D A Bm F#m G D G A', '0 2 3 4 5 4', 'F#2') },
      { by: 'choir', vol: 0.055, notes: comp('D A Bm F#m G D G A', '3+4+5:3', 'F#2') },
    ],
  },
  volcano: {
    speed: 118,
    recorded: 96,
    weather: 'rumble',
    level: 1.46,
    echo: 0.35,
    parts: [
      {
        by: 'brass',
        vol: 0.13,
        notes: `D4:1.5 D4:.5 F4 A4 | G4:.5 F4:.5 D4:3 | D4:1.5 F4:.5 Bb4:2 | G4:1.5 E4:.5 C4:2 |
          A4:1.5 A4:.5 D5 A4 | Bb4:.5 A4:.5 G4:3 | A4 C#5 E5 C#5 | D5:3 -`,
      },
      { by: 'marimba', vol: 0.08, step: 0.5, notes: comp('Dm Dm Bb C Dm Gm A Dm', '0 2 3 2 4 2 3 2', 'A3') },
      { by: 'bass', vol: 0.2, notes: comp('Dm Dm Bb C Dm Gm A Dm', '0 0:.5 0:.5 0 2', 'E2') },
      { by: 'taiko', vol: 0.32, notes: 'x x:.5 x:.5 x x:.5 x:.5' },
      { by: 'shaker', vol: 0.05, step: 0.5, notes: 'x x' },
    ],
  },
  /** Floating. */
  /** Weightless: slow bells and soft voices, with a little rising twinkle like far-off signals. */
  space: {
    speed: 72,
    recorded: 64,
    level: 1.15,
    echo: 0.95,
    parts: [
      {
        by: 'electricPiano',
        vol: 0.2,
        notes: `B5:3 F#5 | A5:2 G5:2 | E5:3 G5 | F#5:4 | B5:3 D6 | C#6:2 A5:2 | G5 A5 B5 E6 | D6:4`,
      },
      { by: 'harp', vol: 0.18, step: 0.5, notes: comp('Gmaj7 D Em7 Bm Gmaj7 A Em7 D', '0 1 2 3 4 3 2 1', 'G2') },
      { by: 'choir', vol: 0.04, notes: comp('Gmaj7 D Em7 Bm Gmaj7 A Em7 D', '0+1+2:4', 'F3') },
      {
        by: 'celesta',
        vol: 0.07,
        step: 0.25,
        notes: '-:3 D6 F#6 A6 F#6 | -:4 | -:2 B5 E6 G6 B6 -:1 | -:4',
      },
    ],
  },
  moon: {
    speed: 64,
    recorded: 64,
    level: 1.3,
    echo: 0.85,
    parts: [
      {
        by: 'celesta',
        vol: 0.2,
        notes: `E5:2 B5:2 | C6:3 G5 | A5:2 E5:2 | D5:4 | G5:2 B5 C6 | E6:3 C6 | A5:2 C6 E5 | D5:3 -`,
      },
      { by: 'harp', vol: 0.22, notes: comp('Cmaj7 Am7 Fmaj7 G', '0 2 4 5', 'F2') },
      { by: 'choir', vol: 0.034, notes: comp('Cmaj7 Am7 Fmaj7 G', '1+2+3:4', 'F3') },
      { by: 'cricket', vol: 0.012, notes: 'x:2' },
    ],
  },
};
