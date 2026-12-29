import { C, INK, RAINBOW, dk } from '../art/palette';
import { F, L, P, at, both, circ, dots, ellipse, spread, idFor } from '../art/ink';
import { HEART, STAR, MOON, BOLT, SHELL, FLAKE, FLAME, shellLines } from '../art/motifs';

/**
 * Places for the doll to stand. They are drawn on her own stage (soles at y = 641,
 * middle at x = 300), so the ground is always under her shoes, and they run far
 * past it so that any screen shape is filled. A phone shows roughly x -20 to 620
 * and y -130 to 800; keep the interesting things in there, at her sides.
 */
export interface Scene {
  id: string;
  name: string;
  draw: () => string;
}

const sky = (c: string) => F('M -1300 -900 H 1900 V 1600 H -1300 Z', c);
const ground = (c: string) => F('M -1300 610 H 1900 V 1600 H -1300 Z', c) + L('M -1300 610 H 1900', INK, 3.5);

/** Repeat a 600-wide backdrop off both sides, mirrored so that the edges meet. */
const wide = (art: string) => {
  const id = idFor(art);
  return (
    `<g id="${id}">${art}</g>` +
    ['scale(-1 1)', 'translate(1200 0) scale(-1 1)', 'translate(-1200 0)', 'translate(1200 0)']
      .map((t) => `<use href="#${id}" transform="${t}"/>`)
      .join('')
  );
};

const cactus = (x: number, y: number, s = 1, pot = C.coral) =>
  at(
    x,
    y,
    s,
    P(
      'M -18 -34 V -70 Q -18 -92 0 -92 Q 18 -92 18 -70 V -34 Z',
      '#7FA06C',
      F('M 6 -100 H 30 V -30 H 6 Z', dk('#7FA06C')),
    ) +
      P('M 17 -52 H 26 V -64 Q 32 -72 38 -64 V -50 Q 38 -40 28 -40 H 17 Z', '#7FA06C') +
      L('M -8 -76 V -68 M -8 -56 V -48 M 5 -64 V -56', dk('#7FA06C', 0.5), 3) +
      P('M -26 -36 H 26 L 20 0 H -20 Z', pot, F('M 8 -40 H 30 V 0 H 8 Z', dk(pot))) +
      P('M -29 -40 H 29 V -28 H -29 Z', pot),
  );
const cloud = (x: number, y: number, s: number, c = '#FFFDF6', o = 1) =>
  at(x, y, s, F('M -48 14 C -58 -10 -28 -20 -20 -10 C -14 -36 18 -34 22 -10 C 42 -22 58 0 46 14 Z', c, o));
const bare = (x: number, s: number, c: string, f = 1) =>
  at(
    x,
    612,
    1,
    `<g transform="scale(${s * f} ${s})">` +
      F(
        'M -20 0 C -10 -60 -14 -140 -12 -240 C -20 -290 -40 -330 -62 -360 L -52 -364 C -30 -340 -14 -316 -4 -290 C 0 -330 4 -390 -4 -452 C 16 -390 12 -320 12 -280 C 24 -310 44 -330 66 -344 L 72 -336 C 44 -310 24 -270 18 -230 C 16 -140 18 -60 28 0 Z',
        c,
      ) +
      '</g>',
  );
const mush = (x: number, y: number, s: number, c: string) =>
  at(
    x,
    y,
    s,
    P('M -11 0 C -8 -14 -10 -26 -12 -34 H 12 C 10 -26 8 -14 11 0 Z', C.cream) +
      P(
        'M -34 -30 C -34 -62 34 -62 34 -30 Q 0 -20 -34 -30 Z',
        c,
        ellipse(-14, -44, 6, 5, C.cream) + ellipse(10, -50, 5, 4, C.cream) + ellipse(22, -36, 5, 4, C.cream),
      ),
  );
const tulip = (x: number, y: number, s: number, c: string) =>
  at(
    x,
    y,
    s,
    L('M 0 0 V -40', INK, 8) +
      L('M 0 0 V -40', '#7FA06C', 3) +
      P('M 0 -8 C -6 -22 -18 -24 -22 -24 C -20 -10 -10 -4 0 -4 Z', '#7FA06C', '', 3.5) +
      P('M -14 -56 L -7 -48 L 0 -60 L 7 -48 L 14 -56 C 16 -40 10 -34 0 -34 C -10 -34 -16 -40 -14 -56 Z', c, '', 3.5),
  );
const tree = (x: number, s: number, c: string) =>
  at(
    x,
    612,
    s,
    F('M -10 0 V -90 H 10 V 0 Z', dk(c, 0.18)) +
      F(
        'M -58 -96 C -86 -140 -52 -186 -22 -178 C -8 -216 48 -204 48 -168 C 84 -152 72 -92 36 -86 C 10 -70 -34 -70 -58 -96 Z',
        c,
      ),
  );
const pine = (x: number, s: number, c: string) =>
  at(
    x,
    612,
    s,
    F('M -8 0 V -30 H 8 V 0 Z', '#8B7A78') +
      F('M -62 -26 L -30 -84 H -46 L -20 -132 H -32 L 0 -190 L 32 -132 H 20 L 46 -84 H 30 L 62 -26 Z', c) +
      F('M -32 -132 L 0 -190 L 32 -132 Q 16 -122 0 -134 Q -16 -122 -32 -132 Z', '#FFFFFF'),
  );
const tower = (x: number, w: number, top: number, c: string) =>
  F(`M ${x} 610 V ${top} H ${x + w} V 610 Z`, c) +
  F(`M ${x - 12} ${top} L ${x + w / 2} ${top - 86} L ${x + w + 12} ${top} Z`, dk(c, 0.1)) +
  F(`M ${x + w / 2} ${top - 112} l 26 10 l -26 10 Z`, C.coral) +
  L(`M ${x + w / 2} ${top - 86} V ${top - 112}`, dk(c, 0.2), 3);
const kelp = (x: number, s: number, c: string) =>
  at(
    x,
    612,
    s,
    F('M -8 0 C -26 -40 12 -70 -6 -112 C -22 -150 8 -180 2 -210 C 28 -176 4 -150 16 -112 C 32 -70 -4 -40 14 0 Z', c),
  );
const coral = (x: number, y: number, s: number, c: string) =>
  at(
    x,
    y,
    s,
    L('M 0 0 V -60 M 0 -24 C -26 -26 -26 -46 -24 -62 M 0 -36 C 24 -38 24 -56 22 -74 M -24 -46 L -38 -58', INK, 20) +
      L('M 0 0 V -60 M 0 -24 C -26 -26 -26 -46 -24 -62 M 0 -36 C 24 -38 24 -56 22 -74 M -24 -46 L -38 -58', c, 11),
  );
const fish = (x: number, y: number, s: number, c: string) =>
  at(
    x,
    y,
    s,
    P(
      'M -26 0 C -14 -20 12 -18 20 -3 L 36 -15 V 15 L 20 3 C 12 18 -14 20 -26 0 Z',
      c,
      F('M -4 -22 h 9 v 44 h -9 Z', C.cream),
      4,
    ) + L('M -14 -3 v 1', INK, 5),
  );
const building = (x: number, w: number, y: number, c: string, win: [number, number, string][]) =>
  F(`M ${x} 610 V ${y + 10} q 0 -10 10 -10 H ${x + w - 10} q 10 0 10 10 V 610 Z`, c) +
  win.map(([a, b, k]) => F(`M ${x + a} ${y + b} h 13 v 20 h -13 Z`, k)).join('');
const house = (x: number, c: string) =>
  at(
    x,
    610,
    1,
    F('M -44 0 L -50 -150 L -66 -146 L 4 -240 L 66 -154 L 50 -152 L 46 0 Z', c) +
      F('M -14 -120 h 30 v 36 h -30 Z', '#F8D07A') +
      L('M 1 -120 v 36 M -14 -102 h 30', c, 4),
  );
const pumpkin = (x: number, y: number, s: number) =>
  at(
    x,
    y,
    s,
    P(
      'M -30 -20 C -34 -48 -12 -50 0 -44 C 12 -50 34 -48 30 -20 C 28 0 -28 0 -30 -20 Z',
      '#EE8A4A',
      F('M 10 -60 H 40 V 0 H 6 Z', dk('#EE8A4A', 0.16)),
    ) +
      L('M -12 -42 C -18 -26 -14 -12 -10 -6 M 12 -42 C 18 -26 14 -12 10 -6', dk('#EE8A4A', 0.45), 3) +
      P('M -5 -44 L -2 -58 H 7 L 5 -43 Z', '#7FA06C') +
      L('M -11 -26 v 1 M 11 -26 v 1', INK, 6) +
      L('M -4 -18 Q 0 -14 4 -18', INK, 3),
  );
const curtain =
  P(
    'M -1300 -900 H 128 V -10 C 120 120 110 260 60 360 C 90 440 100 540 96 612 H -1300 Z',
    '#D5695F',
    F(
      'M 20 -10 C 26 160 20 260 4 360 C 24 440 30 540 30 620 H 50 C 48 520 40 440 26 360 C 48 260 52 120 46 -10 Z M 82 -10 C 84 120 74 260 40 350 C 66 260 100 130 104 -10 Z',
      dk('#D5695F', 0.18),
    ),
    4,
  ) + P('M -1300 350 H 0 Q 34 372 70 350 L 66 372 Q 34 392 0 372 H -1300 Z', C.gold, '', 4);
const lolly = (x: number, y: number, s: number, a: string, b: string) =>
  at(
    x,
    y,
    s,
    L('M 0 0 V -110', INK, 13) +
      L('M 0 0 V -110', C.cream, 5) +
      P(circ(0, -138, 36), a, '') +
      L('M 0 -138 c 8 -10 18 2 8 12 c -14 12 -32 -4 -24 -22 c 10 -22 42 -14 42 12', b, 7),
  );
const gum = (x: number, y: number, s: number, c: string) =>
  at(
    x,
    y,
    s,
    P(
      'M -26 0 C -28 -44 28 -44 26 0 Z',
      c,
      F('M 6 -50 H 34 V 4 H 10 Z', dk(c)) +
        dots(
          [
            [-10, -20, 2.4],
            [2, -28, 2.4],
            [-4, -8, 2.4],
            [12, -14, 2.4],
          ],
          '#FFFFFF',
        ),
    ),
  );

export const SCENES: Scene[] = [
  {
    id: 'plain',
    name: 'Dreamy',
    draw: () =>
      sky('#FBE6E6') +
      ellipse(300, 300, 250, 250, '#FDF2EE') +
      wide(
        cloud(70, 470, 1.7) +
          cloud(540, 440, 1.8) +
          cloud(110, 150, 1) +
          cloud(500, 110, 1.1) +
          spread(
            HEART,
            '#F3B0B4',
            [
              [60, 250],
              [180, 70, -10, 0.8],
              [430, 56, 10, 0.7],
              [552, 250, 0, 0.9],
            ],
            1.3,
          ) +
          spread(STAR(11, 0.45), '#F5CF86', [
            [36, 90],
            [300, 40, 0, 0.8],
            [566, 170, 0, 0.8],
            [130, 330, 0, 0.7],
            [480, 330, 0, 0.7],
          ]),
      ) +
      ground('#F4CDCB') +
      tulip(56, 664, 1.1, C.coral) +
      tulip(544, 664, 1.1, C.lav),
  },
  {
    id: 'castle',
    name: 'Castle',
    draw: () =>
      sky('#FBEDE6') +
      wide(
        spread(
          HEART,
          '#F3B4B4',
          [
            [60, 120],
            [118, 60, 0, 0.7],
            [540, 110],
            [490, 54, 0, 0.7],
            [36, 200, 0, 0.6],
            [566, 206, 0, 0.6],
          ],
          1.1,
        ) + F('M -10 610 V 556 C 60 520 140 530 190 566 H 410 C 460 530 540 520 610 556 V 610 Z', '#DCE5D3'),
      ) +
      tower(24, 84, 330, '#A9C8C0') +
      tower(492, 84, 330, '#A9C8C0') +
      F('M 80 610 V 420 h 24 v 20 h 24 v -20 h 24 v 20 h 296 v -20 h 24 v 20 h 24 v -20 h 24 V 610 Z', '#BBD4CC') +
      [66, 534].map((x) => F(`M ${x - 13} 420 V 390 a 13 15 0 0 1 26 0 V 420 Z`, '#FBEDE6')).join('') +
      ground('#F6D9CF') +
      cactus(66, 646, 0.95, C.pink) +
      cactus(534, 646, 0.95, C.pink),
  },
  {
    id: 'beach',
    name: 'Beach',
    draw: () =>
      sky('#D8ECEC') +
      ellipse(478, 120, 46, 46, '#F8D58A') +
      wide(
        cloud(90, 90, 1) +
          cloud(330, 40, 0.7) +
          [
            [60, 250],
            [96, 216],
            [552, 262],
          ]
            .map(([x, y]) => L(`M ${x - 14} ${y - 5} q 9 -8 14 3 q 5 -11 14 -3`, '#5B7D8A', 4))
            .join('') +
          F(
            'M 0 610 V 450 q 25 -18 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 V 610 Z',
            '#A9D3DC',
          ) +
          F(
            'M 0 610 V 520 q 25 -18 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 t 50 0 V 610 Z',
            '#84BECF',
          ),
      ) +
      ground('#F1DDB8') +
      at(58, 656, 1.5, P(STAR(12, 0.55), C.coral, '', 2.8), 12) +
      at(544, 656, 1.5, P(SHELL, C.pink, shellLines(C.pink), 2.8)),
  },
  {
    id: 'forest',
    name: 'Misty Forest',
    draw: () =>
      sky('#E3E2D3') +
      wide(
        bare(60, 1.35, '#B9BFAA') +
          bare(548, 1.35, '#B9BFAA', -1) +
          bare(160, 1.05, '#CDD0BE', -1) +
          bare(446, 1.05, '#CDD0BE'),
      ) +
      [
        [110, 110, 0.9],
        [500, 70, 0.7],
        [470, 130, 0.5],
      ]
        .map(([x, y, s]) =>
          at(
            x,
            y,
            s,
            F(
              'M 0 6 C -6 -4 -12 -6 -30 -8 C -24 -2 -26 4 -22 10 C -14 4 -8 8 0 16 C 8 8 14 4 22 10 C 26 4 24 -2 30 -8 C 12 -6 6 -4 0 6 Z',
              '#5B4C57',
            ),
          ),
        )
        .join('') +
      ground('#AFB596') +
      tulip(50, 664, 1.25, '#C8453F') +
      tulip(92, 672, 0.95, '#463A44') +
      tulip(552, 664, 1.25, '#C8453F') +
      tulip(510, 672, 0.95, '#463A44'),
  },
  {
    id: 'garden',
    name: 'Bunny Meadow',
    draw: () =>
      sky('#F3EBD8') +
      wide(
        tree(60, 1.5, '#B5CBA0') +
          tree(546, 1.6, '#B5CBA0') +
          tree(150, 1, '#C8D8B4') +
          tree(448, 1, '#C8D8B4') +
          dots(
            [
              [50, 80, 5],
              [100, 150, 4],
              [30, 200, 4],
              [560, 70, 5],
              [520, 40, 4],
              [578, 180, 4],
              [300, 24, 4],
            ],
            '#EFB08C',
          ),
      ) +
      ground('#A9C391') +
      mush(60, 654, 1.1, C.coral) +
      mush(106, 668, 0.7, C.pink) +
      mush(548, 656, 1.15, C.coral),
  },
  {
    id: 'sea',
    name: 'Under the Sea',
    draw: () =>
      sky('#CFE6E1') +
      F('M 282 -900 H 338 L 90 610 H -40 Z M 300 -900 H 330 L 470 610 H 350 Z', '#DDEFEA') +
      wide(
        [
          [30, 1, '#9CC7B4'],
          [92, 0.8, '#AFD3C2'],
          [520, 0.85, '#AFD3C2'],
          [574, 1.1, '#9CC7B4'],
        ]
          .map(([x, s, c]) => kelp(+x, +s, c as string))
          .join('') +
          [
            [70, 130, 12],
            [96, 96, 7],
            [540, 150, 12],
            [518, 116, 7],
            [560, 92, 8],
            [48, 210, 6],
          ]
            .map(([x, y, r]) => L(circ(x, y, r), '#FFFFFF', 4))
            .join(''),
      ) +
      ground('#F1DCBA') +
      coral(64, 650, 0.95, C.coral) +
      coral(546, 650, 0.95, C.pink) +
      fish(62, 226, 0.9, C.gold) +
      at(540, 226, 1, `<g transform="scale(-1 1)">${fish(0, 0, 0.85, C.coral)}</g>`),
  },
  {
    id: 'snow',
    name: 'Snowy Day',
    draw: () =>
      sky('#D5E4EF') +
      wide(
        F('M -20 610 L 90 330 L 190 520 L 300 380 L 420 520 L 520 310 L 640 610 Z', '#B4CBDF') +
          F(
            'M 90 330 L 58 412 L 78 400 L 92 418 L 108 398 L 126 398 Z M 520 310 L 484 386 L 506 376 L 522 394 L 538 372 L 552 390 Z',
            '#FFFFFF',
          ) +
          pine(50, 1.05, '#86AFAC') +
          pine(552, 1.1, '#86AFAC') +
          [
            [60, 110, 1],
            [120, 50, 0.7],
            [540, 100, 1.1],
            [480, 40, 0.7],
            [30, 240, 0.7],
            [574, 220, 0.7],
          ]
            .map(([x, y, s]) => at(x, y, s * 1.1, FLAKE('#FFFFFF')))
            .join(''),
      ) +
      ground('#F4F7F8'),
  },
  {
    id: 'night',
    name: 'Night City',
    draw: () =>
      sky('#EADFF0') +
      wide(
        F(
          'M 0 610 V 380 h 78 v -60 h 70 v 120 h 60 V 610 Z M 600 610 V 350 h -96 v 80 h -70 v -30 h -50 V 610 Z',
          '#B7A6CB',
        ) +
          [
            [24, 410],
            [52, 410],
            [98, 350],
            [122, 350],
            [98, 390],
            [526, 386],
            [560, 386],
            [526, 430],
            [454, 464],
          ]
            .map(([x, y]) => F(`M ${x} ${y} h 14 v 20 h -14 Z`, '#F6D58A'))
            .join('') +
          spread(STAR(9), '#FFF8E8', [
            [540, 60],
            [130, 40, 20, 0.6],
            [40, 190, 0, 0.7],
            [430, 54, 0, 0.7],
            [568, 240, 10, 0.8],
            [250, 40, 0, 0.5],
          ]),
      ) +
      at(74, 84, 3.4, F(MOON, '#F8E3A8')) +
      ground('#9F8DB8') +
      at(
        -26,
        0,
        1,
        L('M 62 612 V 440', INK, 12) +
          L('M 62 612 V 440', '#7C6B95', 5) +
          P('M 44 440 L 34 396 H 90 L 80 440 Z', '#F8DE98') +
          P('M 28 396 L 62 374 L 96 396 Z', '#7C6B95') +
          P('M 42 640 V 616 Q 42 606 62 606 Q 82 606 82 616 V 640 Z', '#7C6B95'),
      ),
  },
  {
    id: 'rainbow',
    name: 'Rainbow Sky',
    draw: () =>
      sky('#DCEDF2') +
      at(
        300,
        520,
        1.02,
        RAINBOW.map((c, i) =>
          L(`M ${-250 + i * 24} 0 A ${250 - i * 24} ${250 - i * 24} 0 0 1 ${250 - i * 24} 0`, c, 25),
        ).join(''),
      ) +
      wide(
        cloud(50, 540, 2) +
          cloud(550, 540, 2) +
          cloud(150, 580, 1.4) +
          cloud(450, 580, 1.4) +
          cloud(80, 70, 0.8) +
          cloud(530, 60, 0.8),
      ) +
      ground('#F3DFE6') +
      at(60, 656, 1.3, P(HEART, RAINBOW[0], '', 3.2)) +
      at(540, 656, 1.3, P(STAR(11, 0.52), RAINBOW[1], '', 3.2)),
  },
  {
    id: 'candy',
    name: 'Candy Land',
    draw: () =>
      sky('#FBE3EC') +
      wide(
        cloud(90, 110, 1.1, '#FFFFFF') +
          cloud(500, 90, 1.2, '#FFFFFF') +
          F('M 0 610 V 470 C 60 400 160 400 230 480 C 300 420 440 380 600 470 V 610 Z', '#F7C3D3') +
          F('M 0 610 V 540 C 100 470 220 500 300 550 C 400 480 520 480 600 530 V 610 Z', '#CBE4D6'),
      ) +
      at(
        300,
        560,
        1.5,
        F('M -60 0 L -46 -70 H 46 L 60 0 Z', '#E9B08E') +
          F('M -58 -66 C -80 -96 -44 -112 -36 -106 C -34 -146 34 -146 36 -106 C 44 -112 80 -96 58 -66 Z', '#FFF6EE') +
          F(circ(0, -142, 12), C.coral),
      ) +
      ground('#F3D3B8') +
      lolly(60, 640, 1.25, C.coral, C.cream) +
      lolly(540, 640, 1.25, C.teal, C.cream) +
      lolly(130, 622, 0.85, C.gold, C.cream) +
      lolly(470, 622, 0.85, C.lav, C.cream) +
      gum(104, 666, 0.9, RAINBOW[2]) +
      gum(500, 668, 0.9, C.pink),
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    draw: () =>
      sky('#E8DFF0') +
      wide(
        [...Array(8)].map((_, i) => F(`M ${i * 80} -900 h 36 v 1460 h -36 Z`, '#EFE8F5')).join('') +
          [...Array(9)]
            .map((_, i) =>
              P(
                `M ${12 + i * 66} ${22 + [0, 10, 17, 21, 22, 21, 17, 10, 0][i]} h 40 l -20 34 Z`,
                RAINBOW[i % 5],
                '',
                4,
              ),
            )
            .join(''),
      ) +
      P(
        'M 190 110 H 410 V 330 H 190 Z',
        '#BFE0EC',
        cloud(250, 200, 0.8) + cloud(360, 260, 0.7) + F(circ(370, 160, 20), '#F8DE98'),
      ) +
      L('M 300 110 V 330 M 190 220 H 410', INK, 12) +
      L('M 300 110 V 330 M 190 220 H 410', C.cream, 5) +
      P('M 176 96 H 236 C 236 190 220 270 180 336 H 164 Z', C.pink) +
      P('M 424 96 H 364 C 364 190 380 270 420 336 H 436 Z', C.pink) +
      L('M 156 92 H 444', INK, 9) +
      F('M -1300 556 H 1900 V 612 H -1300 Z', C.cream) +
      ground('#DDB28C') +
      ellipse(300, 652, 250, 32, '#F3B9C0') +
      ellipse(300, 652, 210, 24, '#F9D8DA') +
      P('M -60 610 V 430 Q -60 410 -36 410 H 60 Q 84 410 84 440 V 610 Z', '#B98A68') +
      P(
        'M -60 610 V 500 Q 60 470 128 506 V 610 Z',
        C.teal,
        spread(HEART, C.cream, [
          [30, 540],
          [80, 560],
          [40, 590],
          [104, 530, 0, 0.8],
        ]),
      ) +
      P('M -60 506 C 10 470 80 470 96 500 C 90 516 20 520 -60 516 Z', C.cream) +
      P('M 500 610 V 480 H 610 V 610 Z', '#B98A68', L('M 500 540 H 610', INK, 4)) +
      L('M 552 510 v 1 M 552 574 v 1', INK, 10) +
      P('M 534 480 L 540 430 H 572 L 578 480 Z', C.lav) +
      P('M 520 430 L 536 384 H 576 L 592 430 Z', '#F8DE98'),
  },
  {
    id: 'theatre',
    name: 'On Stage',
    draw: () =>
      sky('#F8E9DC') +
      ellipse(300, 560, 330, 300, '#FCF4E6') +
      both(curtain) +
      P('M -1250 -900 H 1850 V 34 ' + 'q -38.75 38 -77.5 0 '.repeat(40) + 'Z', '#D5695F', '', 4) +
      ground('#DDAE86') +
      L('M -1300 640 H 1900 M -1300 672 H 1900 M -1300 712 H 1900', '#C7946C', 3),
  },
  {
    id: 'city',
    name: 'Sunny City',
    draw: () =>
      sky('#BFE0DC') +
      wide(
        cloud(76, 130, 1.1) +
          cloud(526, 170, 1) +
          cloud(480, 64, 0.7) +
          building(-10, 110, 330, '#86B2AC', [
            [30, 36, '#F4B3A2'],
            [60, 36, '#F6F0E2'],
            [30, 80, '#F6F0E2'],
            [60, 80, '#F6F0E2'],
            [30, 124, '#F4B3A2'],
            [60, 124, '#F4B3A2'],
          ]) +
          building(104, 80, 420, '#9CC4BD', [
            [18, 30, '#F6F0E2'],
            [46, 30, '#F4B3A2'],
          ]) +
          building(420, 80, 400, '#9CC4BD', [
            [20, 30, '#F4B3A2'],
            [48, 30, '#F6F0E2'],
          ]) +
          building(504, 110, 300, '#86B2AC', [
            [28, 36, '#F6F0E2'],
            [58, 36, '#F4B3A2'],
            [28, 80, '#F4B3A2'],
            [58, 80, '#F6F0E2'],
            [28, 124, '#F6F0E2'],
            [58, 124, '#F6F0E2'],
          ]),
      ) +
      F('M -1300 610 H 1900 V 1600 H -1300 Z', '#54484B') +
      L('M -1300 610 H 1900', INK, 3.5) +
      [...Array(27)]
        .map((_, i) => -1300 + i * 120)
        .map((x) => F(`M ${x + 8} 642 H ${x + 76} L ${x + 84} 684 H ${x - 2} Z`, '#F6EDE0'))
        .join('') +
      L('M 548 610 V 470', INK, 11) +
      L('M 548 610 V 470', '#A5A0A0', 4) +
      P(circ(548, 452, 29), C.coral) +
      at(548, 452, 1.5, F(BOLT, C.cream)),
  },
  {
    id: 'village',
    name: 'Spooky Village',
    draw: () =>
      sky('#E3E6D2') +
      ellipse(300, 250, 230, 230, '#F3EFD9') +
      wide(
        house(70, '#A7AE93') +
          house(536, '#A7AE93') +
          F('M 160 610 V 470 l 40 -40 l 40 40 V 610 Z M 360 610 V 450 l 36 -36 l 36 36 V 610 Z', '#BCC2A6') +
          spread(STAR(9), '#C79A54', [
            [40, 90],
            [104, 48, 0, 0.6],
            [566, 88],
            [500, 40, 0, 0.6],
            [24, 230, 0, 0.6],
            [578, 250, 0, 0.7],
          ]),
      ) +
      ground('#C9C7A4') +
      pumpkin(56, 648, 1.05) +
      pumpkin(546, 650, 1.15),
  },
  {
    id: 'park',
    name: 'Puppy Park',
    draw: () =>
      sky('#DDEBDD') +
      wide(
        cloud(80, 110, 1) +
          cloud(520, 80, 0.9) +
          F('M 0 610 V 470 C 80 430 160 450 220 500 C 300 440 420 430 600 480 V 610 Z', '#BCD3B4') +
          at(
            70,
            612,
            1,
            F('M -8 0 V -100 H 8 V 0 Z', '#9C8468') +
              F(
                'M -58 -96 C -86 -140 -52 -186 -22 -178 C -8 -216 48 -204 48 -168 C 84 -152 72 -92 36 -86 C 10 -70 -34 -70 -58 -96 Z',
                '#9FC08E',
              ),
          ),
      ) +
      at(
        528,
        610,
        1,
        F('M -54 0 V -84 L 0 -134 L 54 -84 V 0 Z', '#E8A08A') +
          F('M -68 -80 L 0 -148 L 68 -80 L 58 -68 L 0 -124 L -58 -68 Z', '#C96A58') +
          F('M -26 0 V -40 a 26 28 0 0 1 52 0 V 0 Z', '#6B4A40'),
      ) +
      ground('#A9C68F') +
      at(
        76,
        662,
        1,
        P(
          'M -16 -4 C -24 -14 -36 -4 -28 2 C -36 8 -24 18 -16 8 H 16 C 24 18 36 8 28 2 C 36 -4 24 -14 16 -4 Z',
          C.cream,
        ),
      ) +
      at(530, 656, 1, P(circ(0, 0, 20), C.coral, F('M -24 -4 Q 0 8 24 -4 V 6 Q 0 18 -24 6 Z', C.cream))),
  },
  {
    id: 'hills',
    name: 'Unicorn Hills',
    draw: () =>
      sky('#E9E3F6') +
      wide(
        spread(STAR(10), '#FFFFFF', [
          [50, 80],
          [120, 40, 10, 0.7],
          [540, 80, 10],
          [470, 40, 0, 0.7],
          [30, 220, 0, 0.7],
          [570, 230, 0, 0.8],
        ]) +
          F('M 0 610 V 480 C 90 400 190 430 250 500 C 330 420 480 380 600 470 V 610 Z', '#D3C8EC') +
          cloud(64, 470, 1.4) +
          cloud(542, 450, 1.5),
      ) +
      ground('#C7DDB9') +
      tulip(56, 662, 1.1, C.gold) +
      tulip(544, 662, 1.1, C.pink),
  },
  {
    id: 'volcano',
    name: 'Volcano',
    draw: () =>
      sky('#F8E2CB') +
      wide(
        F('M -40 610 L 60 420 L 170 610 Z M 430 610 L 540 410 L 660 610 Z', '#DDB09A') +
          [
            [60, 150, 1.2],
            [118, 80, 0.8],
            [540, 140, 1.2],
            [486, 74, 0.8],
            [34, 260, 0.8],
            [570, 260, 0.8],
          ]
            .map(([x, y, s]) => at(x, y, s, F(FLAME, '#F2A65A')))
            .join(''),
      ) +
      F('M 120 610 L 236 330 H 364 L 480 610 Z', '#C98F7C') +
      F(
        'M 236 330 H 364 L 380 372 Q 366 392 352 372 Q 340 420 322 376 Q 306 400 290 370 Q 272 430 254 376 Q 240 392 220 370 Z',
        C.coral,
      ) +
      ground('#D9A98A') +
      [
        [56, 656],
        [546, 656],
      ]
        .map(([x, y]) =>
          at(
            x,
            y,
            1.5,
            P('M -20 8 L -14 -6 L 0 -10 L 16 -4 L 22 8 Z', '#8C6A62', '', 3) +
              at(0, -16, 1.1, P(FLAME, C.gold, '', 2.6)),
          ),
        )
        .join(''),
  },
  {
    id: 'moon',
    name: 'Full Moon',
    draw: () =>
      sky('#5B5A8C') +
      P(circ(300, 250, 214), '#F6E7B8', '', 0.01) +
      ellipse(200, 130, 24, 20, '#EAD79F') +
      ellipse(410, 350, 30, 24, '#EAD79F') +
      ellipse(420, 120, 16, 13, '#EAD79F') +
      wide(
        spread(STAR(9), '#F6E7B8', [
          [40, 90],
          [90, 40, 10, 0.7],
          [556, 80],
          [510, 34, 0, 0.7],
          [24, 260, 0, 0.7],
          [576, 240, 0, 0.8],
          [46, 380, 0, 0.6],
          [560, 390, 0, 0.6],
        ]) +
          cloud(56, 480, 1.4, '#8A88B8') +
          cloud(552, 500, 1.5, '#8A88B8') +
          F('M 0 610 V 540 C 80 490 160 520 240 560 C 340 500 480 500 600 550 V 610 Z', '#474674'),
      ) +
      ground('#3F3E66') +
      at(60, 656, 1.3, P(STAR(12, 0.52), C.gold, '', 3)) +
      at(540, 656, 1.3, P(MOON, C.gold, '', 3)),
  },
];

export const sceneOf = (id: string): Scene => SCENES.find((s) => s.id === id) ?? SCENES[0];
