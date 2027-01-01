import { against, bandsFor, C, RAINBOW, lt } from '../art/palette';
import { P, circ } from '../art/ink';
import { ANKH, BONE_EDGE, GECKO, IVY, PAW, PLANET, SKULL, STAR, STITCH, blossom, bone } from '../art/motifs';
import {
  airmail,
  sleigh,
  thrown,
  BANDS,
  BATS,
  BOLTS,
  BREATH,
  BUBBLES,
  BUTTERFLY,
  CARROT,
  DROP,
  FEATHER,
  FISH,
  FLAKES,
  FLAMES,
  HEARTS,
  LEAF,
  MOONS,
  NOTE,
  SHINE,
  STARS,
  bigBat,
  bigMoon,
  bit,
  blow,
  burst,
  firework,
  flungOff,
  flyingBroom,
  jets,
  loopyStraw,
  mummies,
  petals,
  puffs,
  rain,
  rainbow,
  rings,
  rise,
  says,
  skateboard,
  smoke,
  snowboard,
  zombieHands,
} from '../art/tricks';
import type { ScreenEffect } from '../components/WholeScreen';
import type { TrickSound } from '../sounds';

// What happens when the doll is tapped: every extra has its own trick.

export interface Trick {
  /** How long it goes on for. Beats of a wing or a tail fit in it a whole number of times. */
  ms: number;
  /** What she does, from the `she-` list in tricks.css. */
  she: string;
  /** What the extra does, from the `it-` list there. */
  it?: string;
  /** One beat of a wing or wag of a tail, in ms. */
  beat?: number;
  /** With her hands in the air. */
  up?: boolean;
  /** Halfway through, her hand goes over her mouth and her eyes open wide. */
  oops?: boolean;
  sound: TrickSound;
  /** Something that fills the whole screen; see WholeScreen.tsx. */
  screen?: ScreenEffect;
  /** What it lets fly. `under` and `over` go along with her; `behind` and `front` don't. */
  fx?: (color: string) => Partial<Record<'behind' | 'under' | 'over' | 'front', string>>;
}

const mix = (...art: string[]) => art;

/** The top of whatever she holds up. */
const TIP = [426, 352] as const;
/** A wisp of whatever wakes the dead. */
const GLOW = P(circ(0, 0, 6), '#CBF08F', '', 2.2);
/** Wings: up in the air, with things trailing out of them. */
const wings = (beat: number, fx: Trick['fx'], she = 'float', sound: TrickSound = 'flutter'): Trick => ({
  ms: 2700,
  she,
  it: 'flap',
  beat,
  sound,
  fx,
});
const tail = (she: string, beat: number, sound: TrickSound, fx: Trick['fx']): Trick => ({
  ms: 2400,
  she,
  it: 'wag',
  beat,
  sound,
  fx,
});
/** Wands: four fireworks over her head. */
const wand = (art: string[], more?: Trick['fx']): Trick => ({
  ms: 3000,
  she: 'bounce',
  it: 'swish',
  up: true,
  sound: 'fireworks',
  fx: (color) => ({
    ...more?.(color),
    front:
      firework(art, ...TIP, 470, 170, 350) +
      firework(art, ...TIP, 120, 210, 750) +
      firework(art, ...TIP, 300, 90, 1150, 130) +
      firework(art, ...TIP, 500, 330, 1500, 85),
  }),
});

/** With nothing extra on: a twirl. */
const TWIRL: Trick = {
  ms: 1500,
  she: 'twirl',
  sound: 'giggle',
  fx: () => ({ behind: rise(HEARTS, 10, { over: 500, ms: 1000 }) }),
};

export const TRICKS: Record<string, Trick> = {
  none: TWIRL,

  // ------------------------------------------------------------------- wings
  fairy: wings(300, () => ({ front: rise(mix(...STARS, SHINE), 18) })),
  butterfly: wings(450, (c) => ({
    front: rise([BUTTERFLY(c), BUTTERFLY('#F9D65C'), BUTTERFLY('#A9D3E6')], 12, { size: 2 }),
  })),
  dragonfly: wings(100, () => ({ behind: rise([SHINE, ...BUBBLES], 14) }), 'dart', 'buzz'),
  leafwings: wings(450, (c) => ({ front: rain([LEAF(c), LEAF('#F2A23C'), LEAF('#C9D66B')], 18, { size: 2 }) })),
  petalwings: wings(450, (c) => ({ front: rain(petals(c, lt(c, 0.4), '#FFF1F4'), 20, { size: 1.9 }) })),
  rainbowwings: wings(300, (c) => ({ behind: rainbow(bandsFor(c, RAINBOW[0])), front: rise(BANDS, 10) })),
  crystalwings: wings(300, () => ({ front: rain([...FLAKES, SHINE], 20) })),
  nightwings: wings(450, () => ({
    behind: bit('pop', bigMoon, { x: 300, y: 250, size: 1, ms: 2600 }) + rise(MOONS, 14),
  })),
  heartwings: wings(300, () => ({ front: rise(HEARTS, 18, { size: 1.9 }) })),
  angelwings: wings(450, () => ({
    behind: rings(300, 230, '#FFF3B8', 200, 4, 17),
    front: rain([FEATHER('#FFFDF6'), FEATHER('#F3ECF8'), SHINE], 16, { size: 1.9 }),
  })),
  isiswings: wings(450, () => ({
    behind: bit('pop', P(circ(0, 0, 215), '#F6C65B'), { x: 300, y: 260, size: 1, ms: 2600 }),
    front: rise([ANKH('#F6C65B'), SHINE, ANKH('#4DB6AC')], 12, { size: 1.5 }),
  })),
  gothic: wings(300, () => ({ front: rise(BATS, 12, { size: 1.7 }) })),
  skeleton: wings(
    150,
    () => ({
      front: rise([BONE_EDGE + bone('#FFFDF6'), SKULL()], 12, { size: 1.2 }),
    }),
    'rattle',
    'rattle',
  ),

  // ------------------------------------------------------------------- tails
  cat: tail('shimmy', 600, 'meow', () => ({ front: rise([...HEARTS, P(PAW, C.pink, '', 2.4)], 12) })),
  dog: tail('hop', 200, 'bark', () => ({
    front:
      bit('burst', BONE_EDGE + bone('#FFFDF6'), { x: 150, y: 520, dx: 60, dy: -330, spin: 720, size: 1.8, ms: 2200 }) +
      rise([P(PAW, '#A9714B', '', 2.4), ...HEARTS], 10),
  })),
  werewolf: tail('howl', 600, 'howl', () => ({
    behind: bit('pop', bigMoon, { x: 300, y: 250, size: 1, ms: 2400 }) + rise(STARS, 10),
  })),
  unicorn: tail('hop', 400, 'magic', (c) => ({
    behind: rainbow(bandsFor(c, RAINBOW[4]), 0, 2300),
    front: rise(BANDS, 12),
  })),
  lizard: tail('shimmy', 300, 'slither', (c) => ({
    front: [0, 1, 2]
      .map((i) =>
        bit(
          'drift',
          `<g transform="rotate(${i % 2 ? -90 : 90})">${GECKO([c, '#F2A23C', '#4DB6AC'][i], '#FFF3B8')}</g>`,
          {
            x: i % 2 ? 620 : -20,
            y: 560 + i * 34,
            dx: i % 2 ? -640 : 640,
            size: 1.25,
            wait: i * 350,
            ms: 1500,
          },
        ),
      )
      .join(''),
  })),
  claus: {
    ms: 5600,
    she: 'jig',
    it: 'ring',
    beat: 700,
    up: true,
    sound: 'sleigh',
    fx: () => ({
      behind: sleigh('far', 500, 2100),
      front:
        rain(FLAKES, 22, { ms: 2600, over: 2700 }) +
        airmail(
          [
            [66, 690, 1250],
            [534, 684, 1700],
            [146, 742, 1400],
            [462, 744, 1600],
            [-110, 700, 1100],
            [710, 700, 1850],
          ],
          5100,
        ) +
        sleigh('near', 2900, 1700) +
        thrown(
          [
            [376, 690, 3560],
            [300, 752, 3660],
            [226, 690, 3760],
          ],
          5100,
        ) +
        [66, 226, 376, 534]
          .map((x) => burst([SHINE, P(STAR(8), C.gold, '', 2.4)], x, 660, 80, { n: 7, wait: 4900, ms: 700 }))
          .join(''),
    }),
  },
  tree: {
    ms: 5000,
    she: 'whoops',
    it: 'oops',
    up: true,
    oops: true,
    sound: 'oops',
    fx: (c) => ({
      over: bit('drift', DROP, { x: 176, y: 262, dy: 46, size: 2, wait: 2850, ms: 1300 }),
      front:
        burst([P(STAR(8), c, '', 2.4), SHINE], ...TIP, 150, { n: 10, wait: 500, ms: 900 }) +
        flungOff(700, 88, 4500) +
        puffs(2400) +
        says('Oops!', 462, 176, 2800, 1750),
    }),
  },
  leopard: tail('pounce', 600, 'growl', () => ({
    front: puffs(1480) + burst(FLAKES, 300, 600, 250, { n: 14, wait: 1450 }),
  })),
  dragon: tail('roar', 600, 'roar', () => ({
    over: Array.from({ length: 16 }, (_, i) =>
      bit('drift', BREATH[i % 3], {
        x: 288,
        y: 426,
        dx: -270 + ((i * 37) % 60),
        dy: -70 + ((i * 53) % 150),
        spin: -90,
        size: 1.8 + (i % 4) * 0.6,
        wait: 450 + i * 75,
        ms: 620,
      }),
    ).join(''),
  })),
  bunny: tail('hop', 200, 'boing', () => ({ front: rise([CARROT, ...HEARTS], 12, { size: 1.7 }) })),

  // ------------------------------------------------------------------- wands
  'wand-pinkP': wand(HEARTS),
  'wand-iceP': wand(FLAKES, () => ({ behind: rain(FLAKES, 12) })),
  'wand-fireP': wand(FLAMES),
  'wand-rainbowP': wand(BANDS, () => ({ behind: rainbow(RAINBOW, 100, 2800) })),
  'wand-midnightP': wand(MOONS),
  'wand-oceanP': wand([...BUBBLES, FISH('#F59A45')], () => ({ behind: rise(BUBBLES, 12, { over: 1500 }) })),

  // ------------------------------------------------------------ things to ride
  witch: {
    ms: 3800,
    she: 'fly',
    it: 'gone',
    sound: 'whoosh',
    fx: (c) => ({ under: flyingBroom(c), behind: rise(MOONS, 14, { over: 2000 }), front: puffs(150) }),
  },
  hero: {
    ms: 3600,
    she: 'fly',
    it: 'billow',
    beat: 300,
    up: true,
    sound: 'whoosh',
    fx: () => ({ behind: rise(BOLTS, 14, { over: 1900, size: 1.9 }), front: puffs(150) + puffs(2750) }),
  },
  astro: {
    ms: 3400,
    she: 'blastoff',
    sound: 'jet',
    fx: () => ({ under: jets, behind: puffs(500) + puffs(800) + puffs(2550), front: rise(STARS, 8, { over: 1700 }) }),
  },
  skater: {
    ms: 3400,
    she: 'skate',
    it: 'gone',
    sound: 'skate',
    fx: (c) => ({ under: skateboard(c), front: puffs(2150) + burst(STARS, 300, 610, 230, { n: 14, wait: 2150 }) }),
  },
  snow: {
    ms: 3400,
    she: 'snowboard',
    it: 'gone',
    sound: 'snow',
    fx: (c) => ({
      under: snowboard(c),
      behind: rain(FLAKES, 14, { over: 1400 }),
      front: puffs(850) + puffs(1200) + puffs(2350) + burst(FLAKES, 300, 610, 230, { n: 12, wait: 2350 }),
    }),
  },
  planet: {
    ms: 3200,
    she: 'lift',
    it: 'spin',
    up: true,
    sound: 'magic',
    fx: (c) => ({ behind: rise([PLANET(c), ...STARS, PLANET('#F59A45')], 14, { over: 1600, size: 1.8 }) }),
  },
  gothgirl: {
    ms: 3200,
    she: 'lift',
    it: 'spin',
    up: true,
    sound: 'magic',
    screen: 'night',
    fx: () => ({ behind: rain(petals('#8E6CB8', '#5B4C57', '#CDB1DF'), 20, { over: 1200 }), front: rise(BATS, 6) }),
  },

  // ----------------------------------------------------------- things to hold
  ballerina: {
    ms: 2600,
    she: 'pirouette',
    it: 'grow',
    up: true,
    sound: 'magic',
    fx: (c) => ({
      front:
        burst(petals(c, '#D9504A', '#FFF1F4'), TIP[0], TIP[1], 210, { n: 16, wait: 250, ms: 1400, size: 1.9 }) +
        rain(petals(c, '#D9504A'), 14, { over: 700 }),
    }),
  },
  pharaoh: {
    ms: 5000,
    she: 'summon',
    it: 'conjure',
    up: true,
    sound: 'mummies',
    fx: (c) => ({
      // The outermost are only there on wide screens.
      behind: mummies(
        [
          [40, 640, 0.9, 950],
          [562, 640, 0.9, 1150],
          [-150, 640, 0.9, 1500],
          [752, 640, 0.9, 1600],
        ],
        5000,
        c,
      ),
      over: [500, 1200, 1900, 2600]
        .map((wait) => burst([SHINE, ANKH('#F6C65B')], ...TIP, 130, { n: 9, wait, ms: 800, size: 1.1 }))
        .join(''),
      front:
        rise([SHINE, ANKH('#F6C65B')], 12, { over: 2400, wait: 400, size: 1.2 }) +
        mummies(
          [
            [150, 748, 0.8, 700],
            [456, 752, 0.8, 900],
            [302, 782, 0.84, 1350],
            [-60, 756, 0.84, 1750],
            [664, 756, 0.84, 1900],
          ],
          5000,
          c,
        ),
    }),
  },
  anubis: {
    ms: 2600,
    she: 'pound',
    it: 'pound',
    sound: 'clunk',
    fx: () => ({
      behind: rings(300, 560, '#F6C65B', 700, 4, 24),
      front: puffs(650) + puffs(1300) + rise([ANKH('#F6C65B'), SHINE], 12, { over: 1100 }),
    }),
  },
  zombie: {
    ms: 5000,
    she: 'summon',
    it: 'summon',
    up: true,
    sound: 'undead',
    fx: () => ({
      // The outermost are only there on wide screens.
      behind: zombieHands(
        [
          [96, 634, 0.86, 1050],
          [506, 634, 0.86, 1250],
          [-70, 640, 0.86, 1500],
          [672, 640, 0.86, 1400],
          [-250, 640, 0.86, 1750],
          [850, 640, 0.86, 1650],
        ],
        5000,
      ),
      over: [500, 1200, 1900, 2600].map((wait) => burst([GLOW, SHINE], ...TIP, 120, { n: 9, wait, ms: 800 })).join(''),
      front:
        rise([GLOW], 14, { over: 2400, wait: 400, size: 1.3 }) +
        zombieHands(
          [
            [190, 716, 1.02, 700],
            [420, 722, 1.02, 900],
            [42, 724, 1.08, 1350],
            [566, 716, 1.08, 1550],
            [304, 752, 1.12, 1800],
            [-150, 730, 1.08, 1950],
            [750, 730, 1.08, 2050],
          ],
          5000,
        ),
    }),
  },
  goblet: {
    ms: 2700,
    she: 'bounce',
    up: true,
    sound: 'slurp',
    fx: () => ({ over: loopyStraw(425, 368, '#C8343F'), behind: rise(HEARTS, 10, { over: 900 }) }),
  },
  vampire: {
    ms: 2600,
    she: 'bounce',
    it: 'shake',
    beat: 200,
    up: true,
    sound: 'creak',
    fx: () => ({
      front:
        burst([...BATS, ...HEARTS], 420, 460, 240, { n: 14, wait: 700, ms: 1500, size: 1.9 }) +
        bit('drift', bigBat, { x: 420, y: 460, dx: -300, dy: -330, size: 3.4, wait: 700, ms: 1800 }),
    }),
  },
  skullbag: {
    ms: 2500,
    she: 'hop',
    it: 'swing',
    beat: 500,
    sound: 'pop',
    fx: () => ({
      front: [300, 800, 1300]
        .map((wait, i) =>
          burst(i === 1 ? HEARTS : [SKULL(), ...BATS], 366, 540, 190, { n: 7, wait, ms: 1100, size: 1.8 }),
        )
        .join(''),
    }),
  },
  sugar: {
    ms: 2640,
    she: 'shimmy',
    it: 'shake',
    beat: 220,
    up: true,
    sound: 'maraca',
    fx: () => ({
      front:
        rise([NOTE('#F27FB2'), NOTE('#F6A32D'), NOTE('#3FB5AC')], 14, { size: 1.8 }) +
        burst(petals('#F6A32D', '#E8487F'), ...TIP, 130),
    }),
  },
  clown: {
    ms: 3000,
    she: 'bounce',
    it: 'burst',
    up: true,
    sound: 'balloon',
    fx: (c) => ({
      front:
        burst([...STARS, ...HEARTS], 440, 330, 260, { n: 20, wait: 620, ms: 1300, size: 1.8 }) +
        burst(petals(c, against(c), '#F9D65C'), 440, 330, 190, { n: 14, wait: 640, ms: 1500 }),
    }),
  },
  ivy: {
    ms: 6000,
    she: 'bounce',
    it: 'sprout',
    up: true,
    sound: 'ivy',
    screen: 'ivy',
    fx: () => ({
      front: burst([IVY('#8CC063'), LEAF('#C9695A'), LEAF('#8CC063')], 430, 350, 170, { n: 12, wait: 5000, ms: 950 }),
    }),
  },
  bride: {
    ms: 4200,
    she: 'zapped',
    it: 'spark',
    up: true,
    sound: 'thunder',
    screen: 'storm',
    fx: (c) => ({
      front: [600, 1860]
        .map((wait) =>
          burst([...BOLTS, ...petals(c, '#5B4C57'), STITCH()], 430, 350, 230, { n: 14, wait, ms: 1500, size: 1.8 }),
        )
        .join(''),
    }),
  },
  kimono: {
    ms: 2800,
    she: 'shimmy',
    it: 'wave',
    beat: 560,
    up: true,
    sound: 'whoosh',
    fx: () => ({ front: blow([blossom(), blossom('#FFF1F4'), ...petals(C.pink)], 22, { size: 1.5 }) }),
  },

  // ------------------------------------------------------------- the others
  nutcracker: {
    ms: 3600,
    she: 'clockwork',
    it: 'wind',
    sound: 'windup',
    fx: () => ({
      front: rise([NOTE('#D0433F'), NOTE('#F6C65B'), NOTE('#4E97BE')], 12, { over: 850, size: 1.8, wait: 1200 }),
    }),
  },
  batclip: {
    ms: 3000,
    she: 'bounce',
    it: 'swarm',
    sound: 'flutter',
    fx: (c) => ({
      front: rise([P(circ(0, 0, 4), c, '', 2.4), ...BATS], 10),
    }),
  },
  mermaid: {
    ms: 2700,
    she: 'float',
    it: 'glow',
    beat: 900,
    sound: 'bubbles',
    fx: () => ({
      behind:
        bit('drift', FISH('#F59A45'), { x: -20, y: 260, dx: 640, dy: -40, size: 2.4, ms: 2400 }) +
        bit('drift', FISH('#F9D65C'), { x: -40, y: 480, dx: 660, dy: 30, size: 1.8, wait: 300, ms: 2300 }),
      front: rise(BUBBLES, 18, { size: 1.8 }),
    }),
  },
  dracula: {
    ms: 3400,
    she: 'vanish',
    sound: 'poof',
    fx: () => ({
      front: smoke(150) + `<g class="bat-ride"><g class="bat-wings">${bigBat}</g></g>` + smoke(2550),
    }),
  },
};

/** What tapping her does in this. */
export const trickOf = (accessory: string): Trick => TRICKS[accessory] ?? TWIRL;
