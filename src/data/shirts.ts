import { C, INK, bandsFor, dk, lt, against } from '../art/palette';
import { F, L, P, at, both, circ, spread } from '../art/ink';
import {
  braid,
  GECKO,
  rosettes,
  seigaiha,
  blossom,
  CLOUD,
  ROSE,
  POMPOM,
  diamonds,
  CALAVERA,
  plaid,
  FULL_MOON,
  BRAIN,
  HEART,
  PATCH,
  RIBS,
  STITCH,
  bow,
  ANKH,
  BAT,
  FLAKE,
  LITTLE_TREE,
  PLANET,
  SMILE,
  STAR,
  MOON,
  BOLT,
  PAW,
  SHELL,
  SKULL,
  FLOWER,
  kitty,
  bone,
  BONE_EDGE,
  shellLines,
  emblem,
} from '../art/motifs';
import {
  epaulettes,
  crossed,
  shingles,
  ruff,
  bellL,
  bellS,
  stripesS,
  loose,
  side,
  collar,
  curve,
  scallops,
  sunCollar,
  bangles,
  NILE,
  fur,
} from '../art/garments';
import { PRINCESSES } from './themes';
import type { Item } from '../types';

// Drawn at the body's size. Each top brings its own sleeves and hands.

export const SHIRTS: Item[] = [
  { id: 'none', name: 'No Shirt', color: C.pink },
  {
    id: 'witch',
    name: 'Witch Top',
    theme: 'witch',
    color: '#7F6299',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, C.coral) +
      P(
        'M 268 377 H 332 C 341 410 368 440 384 466 L 366 490 L 344 474 L 322 496 L 300 478 L 278 496 L 256 474 L 234 490 L 216 466 C 232 440 259 410 268 377 Z',
        color,
        F('M 332 370 C 346 410 356 450 362 540 H 420 V 370 Z', INK, 0.12) +
          spread(STAR(9), '#F8DE98', [
            [266, 448],
            [330, 452, 10, 0.9],
          ]) +
          spread(MOON, '#F8DE98', [[299, 462, 0, 0.9]]),
      ) +
      P('M 256 374 Q 300 398 344 374 L 354 392 L 328 404 L 300 396 L 272 404 L 246 392 Z', C.cream) +
      at(300, 406, 1, SKULL()),
  },
  {
    id: 'fairy',
    name: 'Petal Top',
    theme: 'fairy',
    color: C.sage,
    hand: 'short',
    draw: ({ color, skin }) =>
      bellS(skin, lt(color, 0.3), C.pink) +
      [
        [246, 20],
        [354, -20],
        [264, 12],
        [336, -12],
        [282, 6],
        [318, -6],
        [300, 0],
      ]
        .map(([x, a], i) =>
          at(
            x,
            440,
            1,
            P(
              'M -4 -14 C -26 10 -20 36 0 52 C 20 36 26 10 4 -14 Z',
              i % 2 ? color : lt(color, 0.22),
              L('M 0 0 V 42', dk(color, 0.35), 3),
            ),
            a,
          ),
        )
        .join('') +
      P(
        'M 268 377 H 332 C 340 404 356 426 370 446 Q 300 466 230 446 C 244 426 260 404 268 377 Z',
        color,
        F('M 332 370 H 390 V 500 H 346 Z', INK, 0.11),
      ) +
      at(300, 416, 1.5, FLOWER(C.cream)),
  },
  {
    id: 'cat',
    name: 'Kitty Tee',
    theme: 'cat',
    color: C.black,
    hand: 'short',
    draw: ({ color, skin }) =>
      bellS(skin, color, C.pink) +
      loose(color, '', { band: C.pink }) +
      collar(C.pink) +
      at(300, 436, 1.4, kitty(C.cream)),
  },
  {
    id: 'dog',
    name: 'Puppy Hoodie',
    theme: 'dog',
    color: '#A9714B',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, C.cream) +
      loose(color, '', { band: C.cream }) +
      collar('#C99570') +
      L('M 288 404 V 422 M 312 404 V 422', C.cream, 4) +
      at(300, 446, 1.9, F(PAW, C.cream)),
  },
  {
    id: 'gothic',
    name: 'Corset Top',
    theme: 'gothic',
    color: '#463A44',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, lt(color, 0.12), '#C8453F') +
      loose(color, F('M 286 370 H 314 L 322 510 H 278 Z', '#C8453F') + curve(464, 30, lt(color, 0.12))) +
      L('M 286 414 L 314 430 M 314 414 L 286 430 M 284 438 L 316 454 M 316 438 L 284 454', C.cream, 4) +
      at(300, 392, 1.05, SKULL()),
  },
  {
    id: 'mermaid',
    name: 'Shell Top',
    theme: 'mermaid',
    color: '#7FBFA8',
    hand: 'short',
    draw: ({ color, skin }) =>
      bellS(skin, lt(color, 0.4), C.pink) +
      loose(color, scallops(408, 5, dk(color, 0.4)) + curve(464, 40, lt(color, 0.4))) +
      both(at(281, 398, 1.5, P(SHELL, C.pink, shellLines(C.pink), 2.6))),
  },
  {
    id: 'unicorn',
    name: 'Unicorn Knit',
    theme: 'unicorn',
    color: C.lav,
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, C.cream) +
      loose(
        color,
        bandsFor(color, C.lav)
          .map((c, i) => curve(410 + i * 9, 9, c))
          .join(''),
        { band: C.cream },
      ) +
      collar(C.cream) +
      at(300, 408, 1, P(STAR(12, 0.52), C.gold, '', 3)),
  },
  {
    id: 'ballerina',
    name: 'Ballet Top',
    theme: 'ballerina',
    color: '#F4A9B8',
    hand: 'short',
    draw: ({ color, skin }) =>
      bellS(skin, lt(color, 0.4), C.cream) +
      loose(color, curve(464, 40, lt(color, 0.4))) +
      L('M 280 398 L 320 434 M 320 398 L 280 434', C.cream, 6) +
      P('M 255 440 Q 300 452 345 440 L 351 454 Q 300 468 249 454 Z', C.gold),
  },
  {
    id: 'hero',
    name: 'Hero Top',
    theme: 'hero',
    color: C.red,
    hand: 'short',
    draw: ({ color, skin }) =>
      stripesS(skin, C.cream, color) +
      loose(color, '', { band: C.blue }) +
      collar(C.gold) +
      at(300, 432, 1, P(circ(0, 0, 21), C.gold) + at(0, 0, 1.15, F(BOLT, C.cream) + L(BOLT, INK, 2.6))),
  },
  {
    id: 'bunny',
    name: 'Fluffy Top',
    theme: 'bunny',
    color: '#FFF6EE',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, C.pink) +
      P(
        'M 268 377 H 332 C 341 410 366 440 380 464 q 4 16 -12 18 q -12 11 -24 3 q -10 10 -22 3 q -11 8 -22 0 q -11 8 -22 0 q -12 7 -22 -3 q -12 8 -24 -3 q -16 -2 -12 -18 C 234 440 259 410 268 377 Z',
        color,
        F('M 332 370 C 346 410 356 450 362 540 H 420 V 370 Z', INK, 0.09),
      ) +
      collar(C.pink) +
      at(
        300,
        442,
        1.15,
        P('M -14 -4 C -20 -34 -8 -38 -5 -14 H 5 C 8 -38 20 -34 14 -4 C 20 16 -20 16 -14 -4 Z', C.pink, '', 3) +
          L('M -5 -1 v 2 M 5 -1 v 2', INK, 4.5),
      ),
  },
  {
    id: 'pharaoh',
    name: 'Linen Wrap',
    theme: 'pharaoh',
    color: NILE.linen,
    draw: ({ color, skin }) =>
      loose(
        color,
        L('M 262 404 L 350 440 M 246 424 L 350 466 M 230 448 L 320 486 M 338 404 L 300 422', dk(color, 0.2), 4),
        { band: NILE.gold },
      ) +
      bangles(skin, NILE.gold, NILE.teal) +
      sunCollar([NILE.teal, NILE.linen, NILE.coral, NILE.teal, NILE.black]) +
      at(300, 448, 0.95, ANKH(NILE.coral)),
  },
  {
    id: 'anubis',
    name: 'Jackal Top',
    theme: 'anubis',
    color: NILE.mint,
    hand: 'short',
    draw: ({ color, skin }) =>
      bellS(skin, lt(color, 0.2), '#F6C65B') +
      loose(color, curve(416, 9, '#F6C65B') + curve(438, 9, '#F6C65B') + curve(460, 40, NILE.coral)) +
      sunCollar([NILE.linen, NILE.coral], '#F6C65B') +
      at(300, 452, 1.5, P(HEART, NILE.coral, '', 2.8)),
  },
  {
    id: 'astro',
    name: 'Space Jacket',
    theme: 'astro',
    color: '#EE8A4A',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, C.cream) +
      loose(color, L('M 190 424 Q 300 444 410 424 M 180 450 Q 300 470 420 450', dk(color, 0.22), 4), {
        band: C.cream,
      }) +
      L('M 300 396 V 486', INK, 5) +
      at(262, 436, 1.05, PLANET('#7F9FD0')) +
      at(338, 436, 1, P(STAR(12, 0.52), '#F7CE62', '', 3)) +
      P('M 248 372 Q 300 404 352 372 L 344 396 Q 300 418 256 396 Z', '#9DB0CC'),
  },
  {
    id: 'skater',
    name: 'Smiley Tee',
    theme: 'skater',
    color: '#EE7FA4',
    hand: 'short',
    draw: ({ color, skin }) => stripesS(skin, C.cream, INK) + loose(color) + collar(C.cream) + at(300, 440, 2, SMILE()),
  },
  {
    id: 'snow',
    name: 'Snow Jacket',
    theme: 'snow',
    color: '#EE7FA4',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, '#8E6CB8') +
      loose(
        color,
        F('M 180 434 L 260 450 L 300 430 L 340 450 L 420 434 V 520 H 180 Z', '#58ABA2') +
          L('M 180 434 L 260 450 L 300 430 L 340 450 L 420 434', C.cream, 7),
      ) +
      L('M 300 396 V 486', INK, 4.5) +
      at(342, 466, 0.85, FLAKE(C.cream)) +
      fur(C.cream),
  },
  {
    id: 'gothgirl',
    name: 'Lace Corset',
    theme: 'gothgirl',
    color: C.black,
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, lt(color, 0.12), '#8E6CB8') +
      loose(
        color,
        F('M 268 370 L 256 500 H 344 L 332 370 Z', '#8E6CB8') +
          L('M 262 404 L 250 490 M 338 404 L 350 490', C.cream, 3),
      ) +
      L(
        'M 284 414 L 316 428 L 284 442 L 316 456 L 284 470 M 316 414 L 284 428 L 316 442 L 284 456 L 316 470',
        C.cream,
        3.5,
      ) +
      P('M 256 374 q 11 14 22 12 q 11 12 22 5 q 11 7 22 -5 q 11 2 22 -12 l -6 -7 q -38 24 -76 0 Z', C.cream) +
      at(300, 398, 0.75, P(BAT, color, '', 3)),
  },
  {
    id: 'zombie',
    name: 'Torn Tee',
    theme: 'zombie',
    color: '#A8CF98',
    hand: 'short',
    draw: ({ color, skin }) =>
      bellS(skin, lt(color, 0.35), '#77658C') +
      P(
        'M 268 377 H 332 C 341 410 366 446 384 476 L 364 472 L 350 494 L 330 476 L 312 500 L 294 478 L 274 496 L 258 474 L 240 492 L 234 472 L 216 476 C 234 446 259 410 268 377 Z',
        color,
        side + at(252, 464, 0.72, PATCH(C.pink), -12) + at(346, 456, 0.8, STITCH(), 62),
      ) +
      collar('#77658C') +
      at(300, 434, 1.5, BRAIN(C.pink)),
  },
  {
    id: 'skeleton',
    name: 'Ribs Tee',
    theme: 'skeleton',
    color: C.black,
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, C.cream) + loose(color) + collar(C.cream) + at(300, 440, 1.02, RIBS('#FFF8EE')),
  },
  {
    id: 'vampire',
    name: 'Vampire Top',
    theme: 'vampire',
    color: '#A82C42',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, '#4A3A4C', color) +
      loose(color, '', { band: '#4A3A4C' }) +
      P(
        'M 282 386 H 318 L 326 404 Q 332 414 322 416 L 330 434 Q 334 444 322 444 Q 312 456 300 448 Q 288 456 278 444 Q 266 444 270 434 L 278 416 Q 268 414 274 404 Z',
        C.cream,
        L('M 274 416 Q 300 428 326 416 M 270 436 Q 300 446 330 436', dk(C.cream, 0.3), 3),
      ) +
      P('M 252 372 L 300 392 L 348 372 L 352 392 L 300 410 L 248 392 Z', '#4A3A4C') +
      at(300, 396, 0.9, P(HEART, '#F0617A', '', 3)),
  },
  {
    id: 'dracula',
    name: 'Fancy Vest',
    theme: 'dracula',
    color: '#C8343F',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, C.cream, C.black) +
      loose(
        color,
        F('M 278 370 H 322 L 300 432 Z', C.cream) +
          L('M 270 377 L 300 432 L 330 377', INK, 4) +
          L('M 300 432 V 500', INK, 4),
      ) +
      F(circ(310, 446, 3.6) + circ(310, 464, 3.6), C.gold) +
      L('M 310 456 Q 332 474 352 456', INK, 6) +
      L('M 310 456 Q 332 474 352 456', C.gold, 2.6) +
      collar(C.cream) +
      at(300, 394, 0.62, bow(C.black)),
  },
  {
    id: 'werewolf',
    name: 'Ripped Flannel',
    theme: 'werewolf',
    color: '#C94B48',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, '#A79CA4') +
      P(
        'M 268 377 H 332 C 341 410 366 446 384 480 L 362 476 L 348 496 L 330 480 L 312 502 L 296 482 L 276 498 L 258 480 L 240 494 L 232 474 L 216 480 C 234 446 259 410 268 377 Z',
        color,
        plaid('#4A3338') + side,
      ) +
      // Fur bursting out of the front.
      P(
        'M 276 380 H 324 L 318 404 L 326 410 L 312 424 L 314 436 L 300 446 L 286 436 L 288 424 L 274 410 L 282 404 Z',
        '#A79CA4',
        L('M 292 404 L 296 412 M 308 402 L 304 410 M 298 422 L 301 430', dk('#A79CA4', 0.35), 3),
      ) +
      both(P('M 254 372 L 276 376 L 290 392 L 262 404 Z', color, plaid('#4A3338'))) +
      at(344, 452, 0.72, FULL_MOON()),
  },
  {
    id: 'sugar',
    name: 'Fiesta Top',
    theme: 'sugar',
    color: '#E8487F',
    hand: 'short',
    draw: ({ color, skin }) =>
      bellS(skin, C.cream, '#3FB5AC') +
      loose(color, curve(462, 40, C.black) + L('M 200 462 Q 300 484 400 462', '#F6A32D', 5)) +
      both(at(256, 446, 0.72, FLOWER('#F6A32D', C.cream, false))) +
      collar(
        '#3FB5AC',
        'M 252 373 Q 300 398 348 373 L 366 398 Q 356 412 342 405 Q 332 419 317 411 Q 300 424 283 411 Q 268 419 258 405 Q 244 412 234 398 Z',
      ) +
      at(300, 438, 1.5, CALAVERA()),
  },
  {
    id: 'clown',
    name: 'Jester Top',
    theme: 'clown',
    color: '#F27FB2',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, against(color), color) +
      loose(color, diamonds(against(color), 26, 36)) +
      ruff(C.cream, color) +
      at(300, 444, 0.9, POMPOM(C.cream)) +
      at(300, 472, 0.9, POMPOM(C.cream)),
  },
  {
    id: 'dragon',
    name: 'Cloud Jacket',
    theme: 'dragon',
    color: '#DB4A40',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, '#F2B53F') +
      loose(color, '', { band: '#F2B53F' }) +
      L('M 300 392 V 484', INK, 3.5) +
      [412, 434, 456]
        .map(
          (y) =>
            L(`M 284 ${y} H 316`, INK, 9) +
            L(`M 284 ${y} H 316`, '#3FA58E', 4.2) +
            P(circ(300, y, 4.5), '#F2B53F', '', 2.6),
        )
        .join('') +
      at(262, 452, 0.85, CLOUD(C.cream)) +
      at(341, 440, 0.8, CLOUD(C.cream)) +
      collar('#F2B53F'),
  },
  {
    id: 'ivy',
    name: 'Leafy Top',
    theme: 'ivy',
    color: '#6FAE4E',
    hand: 'short',
    draw: ({ color, skin }) =>
      bellS(skin, '#5B9A48', color) +
      loose('#3F6B34') +
      shingles(
        [
          [474, 72, 6, 1.2],
          [450, 58, 5, 1.2],
          [424, 42, 4, 1.15],
          [396, 46, 5, 1.1],
        ],
        color,
      ) +
      both(P(circ(274, 440, 5.5), '#8E5FC0', '', 2.8)),
  },
  {
    id: 'bride',
    name: 'Bandage Top',
    theme: 'bride',
    color: '#F6F1E7',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, dk(color, 0.2)) +
      loose(
        color,
        L(
          'M 240 408 L 360 392 M 236 414 L 364 422 M 220 446 L 390 430 M 210 452 L 390 464 M 220 480 L 380 470',
          dk(color, 0.32),
          3,
        ),
      ) +
      at(270, 456, 0.85, STITCH(INK, 3), 14) +
      collar('#5B4C57') +
      at(300, 404, 1.15, ROSE('#A83A52')),
  },
  {
    id: 'kimono',
    name: 'Happi Coat',
    theme: 'kimono',
    color: '#3E6FA8',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, '#FFF6EA') +
      loose(color, seigaiha(206, 476, 8, 4, lt(color, 0.5)) + at(0, 0, 1, crossed('#FFF6EA', '#D9574C')), {
        band: '#D9574C',
      }) +
      at(338, 428, 0.72, blossom('#FFF1F4')),
  },
  {
    id: 'nutcracker',
    name: 'Parade Jacket',
    theme: 'nutcracker',
    color: '#3A4E86',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, '#D0433F') +
      loose(color, L('M 300 380 V 480', dk(color, 0.4), 4), { band: '#D0433F' }) +
      braid([414, 434, 454], C.gold, 24) +
      epaulettes() +
      collar('#D0433F'),
  },
  {
    id: 'lizard',
    name: 'Gecko Hoodie',
    theme: 'lizard',
    color: '#F2A23C',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, '#7CC36A') +
      loose(color, '', { band: '#7CC36A' }) +
      collar(lt(color, 0.35)) +
      at(300, 440, 1.02, GECKO('#7CC36A', '#F8F0B4'), 16),
  },
  {
    id: 'leopard',
    name: 'Leopard Top',
    theme: 'leopard',
    color: '#EEF2F8',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, '#8CC4E4') +
      loose(
        color,
        rosettes('#69758C', [
          [300, 428, 0, 0.85],
          [268, 432, 80, 0.85],
          [332, 432, 200, 0.85],
          [248, 456, 140, 0.85],
          [286, 454, 30, 0.85],
          [320, 456, 260, 0.85],
          [354, 456, 100, 0.85],
        ]),
        { band: '#8CC4E4' },
      ) +
      fur('#FFFDF6'),
  },

  {
    id: 'tree',
    name: 'Jolly Sweater',
    theme: 'tree',
    color: '#D9504C',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, '#FFFDF6') +
      loose(
        color,
        L(
          'M 234 408 l 8 8 l 8 -8 l 8 8 l 8 -8 l 8 8 l 8 -8 l 8 8 l 8 -8 l 8 8 l 8 -8 l 8 8 l 8 -8 l 8 8 l 8 -8 l 8 8',
          '#FFFDF6',
          4,
        ) + both(at(244, 444, 0.62, FLAKE('#FFFDF6', 3.2))),
        { band: '#FFFDF6' },
      ) +
      at(300, 442, 1.15, LITTLE_TREE('#4E9B5C')) +
      collar('#FFFDF6'),
  },

  {
    id: 'claus',
    name: 'Cozy Coat',
    theme: 'claus',
    color: '#D0433F',
    hand: 'long',
    draw: ({ color, skin }) =>
      bellL(skin, color, '#FFFDF6') +
      loose(color, F('M 289 370 H 311 V 500 H 289 Z', '#FFFDF6') + L('M 289 380 V 490 M 311 380 V 490', INK, 3.6), {
        band: '#FFFDF6',
      }) +
      P(circ(300, 424, 5) + circ(300, 443, 5), C.gold, '', 3) +
      fur('#FFFDF6'),
  },
  {
    id: 'dogbone',
    name: 'Bone Tee',
    theme: 'dog',
    color: C.coral,
    hand: 'short',
    draw: ({ color, skin }) =>
      bellS(skin, color) +
      loose(C.cream, [392, 416, 440, 464].map((y) => curve(y, 11, '#EFC3A4')).join('')) +
      collar(color) +
      at(300, 434, 1.2, BONE_EDGE + bone('#FFFFFF')),
  },
  {
    id: 'skull',
    name: 'Skull Tee',
    theme: 'gothic',
    color: '#463A44',
    hand: 'short',
    draw: ({ color, skin }) =>
      stripesS(skin, C.cream, color) + loose(color) + collar('#C8453F') + at(300, 436, 2, SKULL()),
  },
  ...PRINCESSES.map((p): Item => {
    const long = p.id === 'iceP' || p.id === 'midnightP';
    return {
      id: `top-${p.id}`,
      name: `${p.short} Top`,
      theme: p.id,
      color: p.color,
      hand: long ? 'long' : 'short',
      draw: ({ color, skin }) => {
        const pale = color === p.color ? p.pale : lt(color, 0.5);
        return (
          (long ? bellL : bellS)(skin, pale, p.trim) +
          P(
            'M 268 377 H 332 C 338 400 344 420 350 436 C 366 450 380 466 386 478 Q 366 494 346 483 Q 324 498 300 487 Q 276 498 254 483 Q 234 494 214 478 C 220 466 234 450 250 436 C 256 420 262 400 268 377 Z',
            color,
            side + F('M 200 470 Q 300 494 400 470 V 510 H 200 Z', pale),
          ) +
          P('M 250 430 Q 300 443 350 430 L 353 444 Q 300 458 247 444 Z', p.trim) +
          at(300, 407, 1.3, emblem(p.emblem, p.mark))
        );
      },
    };
  }),
];
