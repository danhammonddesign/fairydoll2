import { C, INK, RAINBOW, bandsFor, dk, lt } from '../art/palette';
import { F, L, P, at, both, circ } from '../art/ink';
import {
  HEART,
  STAR,
  MOON,
  BOLT,
  SHELL,
  SKULL,
  FLAKE,
  FLAME,
  ROSE,
  bone,
  BONE_EDGE,
  bow,
  shellLines,
  rainbowBadge,
} from '../art/motifs';
import { PRINCESSES } from './themes';
import { HANDS } from '../art/garments';
import type { DrawCtx, Item } from '../types';

// `back` goes behind her, `draw` around her neck, and `front` in her hand.

const wing = (c: string) =>
  P(
    'M 296 410 C 220 300 70 262 34 330 C 10 392 110 446 292 432 Z',
    c,
    F('M 276 416 C 210 340 100 300 62 342 C 50 384 140 420 276 420 Z', '#F6DCE6'),
  ) +
  P(
    'M 292 430 C 200 430 84 470 100 520 C 124 566 230 540 294 440 Z',
    c,
    F('M 276 440 C 210 446 126 480 128 510 C 150 536 220 510 276 444 Z', '#F6DCE6'),
  );
const batWing = (c: string) =>
  `<g transform="translate(292 440) scale(1.28) translate(-292 -430)">${P('M 292 420 C 250 360 180 330 96 340 C 110 362 104 384 84 400 C 108 402 116 420 110 442 C 134 434 152 444 156 466 C 180 446 208 446 220 466 C 244 448 272 440 292 446 Z', c, L('M 286 428 C 230 390 170 366 104 344 M 280 434 C 220 410 170 420 116 438 M 282 438 C 240 430 190 440 160 460', lt(c, 0.35), 3))}</g>`;
const TAIL = 'M 290 506 C 400 552 470 530 496 452 C 502 408 556 404 560 450 C 562 540 470 616 290 566 Z';
const tail = (c: string, tip: string) => P(TAIL, c, F('M 480 390 H 580 V 456 Q 530 470 480 452 Z', tip));
const rainbowTail = (bands: string[]) =>
  P(
    TAIL,
    bands[4],
    [0, 1, 2, 3]
      .map((i) =>
        L(
          `M 280 ${512 + i * 13} C ${400 + i * 4} ${558 + i * 12} ${480 + i * 13} ${530 + i * 13} ${500 + i * 13} ${446 + i * 2} V 400`,
          bands[i],
          14,
        ),
      )
      .join(''),
  );
const ribbon = (c: string) => P('M 262 372 Q 300 400 338 372 L 342 386 Q 300 416 258 386 Z', c);
const cottontail = (color: string) =>
  P(
    'M 408 486 C 400 462 426 450 440 462 C 458 450 480 464 476 484 C 494 498 482 524 462 520 C 450 538 424 534 420 518 C 400 516 394 498 408 486 Z',
    color,
    F('M 396 506 C 430 524 470 516 492 494 V 540 H 396 Z', dk(color, 0.13)),
  );
const collarBell =
  ribbon(C.pink) + at(300, 404, 1, P(circ(0, 0, 12), C.gold, '', 3.5) + L('M -5 2 H 5 M 0 2 V 7', INK, 3));
const collarBone = ribbon(C.coral) + at(300, 412, 0.85, BONE_EDGE + bone('#FFFDF6'));
const collarBow = (c: string) => ribbon(c) + at(300, 398, 0.42, bow(C.pink));
const cape = (c: string) =>
  P(
    'M 262 378 C 180 410 110 470 60 530 C 92 530 98 560 130 554 C 156 548 170 576 204 562 H 396 C 430 576 444 548 470 554 C 502 560 508 530 540 530 C 490 470 420 410 338 378 Z',
    c,
    F('M 180 580 C 220 500 250 440 262 378 H 338 C 350 440 380 500 420 580 Z', dk(c, 0.3)),
  ) + both(L('M 240 408 C 190 446 150 500 134 548', dk(c, 0.45), 3.5));
/** Something in her hand, wherever her sleeve leaves it. */
const held = (ctx: DrawCtx, art: string, turn: number) => {
  const [x, y] = HANDS[ctx.hand ?? 'bare'];
  const up = ctx.hand === 'up';
  return (
    `<g class="arm-right">` +
    at(x + 2, y - 4, 1.25, art, up ? 14 : turn) +
    (ctx.skin && P(circ(x, y, 14), ctx.skin)) +
    '</g>'
  );
};
const bat = (c: string, x: number, y: number, s: number, r = 0) =>
  at(
    x,
    y,
    s,
    P(
      'M 0 6 C -6 -4 -12 -6 -30 -8 C -24 -2 -26 4 -22 10 C -14 4 -8 8 0 16 C 8 8 14 4 22 10 C 26 4 24 -2 30 -8 C 12 -6 6 -4 0 6 Z M -5 -2 L -3 -10 L 0 -5 L 3 -10 L 5 -2 Z',
      c,
      '',
      2,
    ) + F(circ(-2.5, 4, 1.4) + circ(2.5, 4, 1.4), C.cream),
    r,
  );
const stick = (c: string) => L('M 0 26 V -66', INK, 14) + L('M 0 26 V -66', c, 5.5);
/** What is on top of each princess's wand. */
const WANDS: Record<string, { own: string; stick?: string; head: (c: string) => string }> = {
  pinkP: { own: C.coral, head: (c) => at(0, -88, 2.7, P(HEART, c, F('M 3 -14 H 16 V 12 H 4 Z', dk(c, 0.16)), 1.7)) },
  iceP: { own: '#DDEFF7', head: (c) => at(0, -92, 2.5, FLAKE(INK, 5.6) + FLAKE(c)) },
  fireP: { own: '#D8483A', head: (c) => at(0, -86, 2.3, P(FLAME, c, '', 2) + at(1, 4, 0.5, F(FLAME, C.gold))) },
  rainbowP: {
    own: RAINBOW[0],
    head: (c) =>
      at(
        0,
        -90,
        2.6,
        rainbowBadge(bandsFor(c, RAINBOW[0])) +
          P('M -18 11 C -20 4 -14 2 -12 5 C -10 0 -4 2 -4 7 C -2 10 -4 12 -6 12 H -16 Z', '#FFFDF6', '', 1.8) +
          P('M 18 11 C 20 4 14 2 12 5 C 10 0 4 2 4 7 C 2 10 4 12 6 12 H 16 Z', '#FFFDF6', '', 1.8),
      ),
  },
  midnightP: {
    own: '#F6E7B8',
    head: (c) => at(-2, -90, 2.5, P(MOON, c, '', 1.8) + at(6, -5, 0.45, P(STAR(11, 0.5), C.gold, '', 2.6))),
  },
  oceanP: {
    own: '#5FB3C4',
    head: (c) => at(0, -88, 2.5, P(SHELL, c, shellLines(c), 1.8) + at(0, 13, 1, P(circ(0, 0, 4.5), C.cream, '', 1.6))),
  },
};

export const ACCESSORIES: Item[] = [
  { id: 'none', name: 'Nothing', color: C.pink },
  {
    id: 'witch',
    name: 'Broomstick',
    theme: 'witch',
    frame: '282 459 140 163',
    color: C.gold,
    front: (ctx) =>
      held(
        ctx,
        L('M 0 -58 V 40', INK, 17) +
          L('M 0 -58 V 40', '#A9714B', 9) +
          P(
            'M -12 26 H 12 C 18 50 32 74 34 96 L 22 90 L 12 102 L 0 92 L -12 102 L -22 90 L -34 96 C -32 74 -18 50 -12 26 Z',
            ctx.color,
            L('M 0 40 V 88 M -8 44 L -16 82 M 8 44 L 16 82', dk(ctx.color, 0.4), 3),
          ) +
          P('M -14 22 H 14 V 36 H -14 Z', C.coral),
        24,
      ),
  },
  {
    id: 'fairy',
    name: 'Fairy Wings',
    theme: 'fairy',
    frame: '53 378 494 236',
    color: '#D5EAF0',
    back: ({ color }) => both(wing(color)),
  },
  {
    id: 'cat',
    name: 'Tail & Bell',
    theme: 'cat',
    frame: '262 372 330 236',
    alone: ({ color }) => tail(color, C.pink) + at(-270, -390, 2.1, collarBell),
    color: C.black,
    back: ({ color }) => tail(color, C.pink),
    draw: () => collarBell,
  },
  {
    id: 'dog',
    name: 'Bone Collar',
    theme: 'dog',
    frame: '262 372 330 236',
    alone: ({ color }) => tail(color, C.cream) + at(-270, -390, 2.1, collarBone),
    color: '#A9714B',
    back: ({ color }) => tail(color, C.cream),
    draw: () => collarBone,
  },
  {
    id: 'gothic',
    name: 'Bat Wings',
    theme: 'gothic',
    frame: '48 401 504 165',
    color: '#5B4C57',
    back: ({ color }) => both(batWing(color)),
  },
  {
    id: 'batclip',
    name: 'Bat Swarm',
    theme: 'gothic',
    frame: '4 -6 192 140',
    alone: ({ color }) => bat(color, 62, 40, 1.9, -10) + bat(color, 142, 62, 1.5, 12) + bat(color, 76, 100, 1.4, 6),
    color: '#5B4C57',
    front: ({ color }) =>
      bat(color, 150, 398, 1.5, -10) +
      bat(color, 96, 470, 1.15, 8) +
      bat(color, 446, 392, 1.5, 10) +
      bat(color, 506, 462, 1.15, -8),
  },
  {
    id: 'mermaid',
    name: 'Pearl Shells',
    theme: 'mermaid',
    frame: '230 430 140 112',
    color: C.pink,
    draw: ({ color }) =>
      [0, 1, 2, 3, 4, 5, 6, 7, 8]
        .map((i) => {
          const a = (i - 4) / 4;
          return P(circ(300 + a * 36, 398 - a * a * 22, 5.5), C.cream, '', 2.8);
        })
        .join('') +
      [0, 1, 2, 3, 4, 5, 6, 7, 8]
        .map((i) => {
          const a = (i - 4) / 4;
          return P(circ(300 + a * 42, 420 - a * a * 36, 5.5), C.cream, '', 2.8);
        })
        .join('') +
      at(300, 434, 1.5, P(SHELL, color, shellLines(color), 2.4)),
  },
  {
    id: 'unicorn',
    name: 'Rainbow Tail',
    theme: 'unicorn',
    frame: '282 485 256 164',
    color: RAINBOW[4],
    back: ({ color }) => rainbowTail(bandsFor(color, RAINBOW[4])),
  },
  {
    id: 'ballerina',
    name: 'Rose Bouquet',
    theme: 'ballerina',
    frame: '316 449 140 112',
    color: C.pink,
    front: (ctx) =>
      held(
        ctx,
        P('M -26 -34 L 0 34 L 26 -34 Z', C.cream, F('M 6 -40 H 40 L 0 46 Z', dk(C.cream))) +
          [
            [-22, -38, ctx.color],
            [22, -38, ctx.color],
            [0, -34, '#D9504A'],
            [-12, -58, '#D9504A'],
            [13, -58, ctx.color],
          ]
            .map(([x, y, c]) => at(+x, +y, 1.1, ROSE(c as string)))
            .join(''),
        38,
      ),
  },
  {
    id: 'hero',
    name: 'Hero Cape',
    theme: 'hero',
    frame: '79 450 442 185',
    color: C.gold,
    back: ({ color }) => cape(color),
    draw: ({ color }) =>
      ribbon(color) + at(300, 398, 0.8, P(circ(0, 0, 13), C.red, '', 4) + at(0, 0, 0.7, F(BOLT, C.cream))),
  },
  {
    id: 'bunny',
    name: 'Cottontail',
    theme: 'bunny',
    frame: '52 58 166 142',
    alone: ({ color }) => at(-330, -404, 1.05, cottontail(color)) + at(-270, -370, 1.35, collarBow(color)),
    color: '#FFF6EE',
    back: ({ color }) => at(-44, -4, 1, cottontail(color)),
    draw: ({ color }) => collarBow(color),
  },
  {
    id: 'skullbag',
    name: 'Skull Bag',
    theme: 'gothic',
    frame: '262 452 140 128',
    color: C.coral,
    front: ({ color }) =>
      L('M 270 382 C 300 420 350 450 378 474', INK, 15) +
      L('M 270 382 C 300 420 350 450 378 474', color, 6) +
      at(
        392,
        496,
        1.2,
        P(
          'M -28 -14 Q -28 -28 -14 -28 H 14 Q 28 -28 28 -14 V 16 Q 28 28 14 28 H -14 Q -28 28 -28 16 Z',
          color,
          F('M 14 -30 H 32 V 32 H 14 Z', dk(color)),
        ) +
          P('M -29 -16 Q -28 -29 -14 -29 H 14 Q 28 -29 29 -16 Q 24 4 0 4 Q -24 4 -29 -16 Z', lt(color, 0.15)) +
          at(0, 4, 1.1, SKULL()),
      ),
  },
  ...PRINCESSES.map((p): Item => {
    const { own, head } = WANDS[p.id];
    return {
      id: `wand-${p.id}`,
      name: `${p.short} Wand`,
      theme: p.id,
      frame: '319 428 166 142',
      color: own,
      front: (ctx) => held(ctx, stick(p.trim) + at(0, -58, 0.36, bow(p.pale)) + head(ctx.color), 50),
    };
  }),
];
