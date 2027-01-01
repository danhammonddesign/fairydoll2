import { C, INK, RAINBOW, dk, lt, against } from '../art/palette';
import { F, L, P, at, circ } from '../art/ink';
import {
  rosettes,
  IVY,
  POMPOM,
  ROSE,
  BRAIN,
  STITCH,
  BAT,
  PLANET,
  SMILE,
  checks,
  HEART,
  STAR,
  MOON,
  BOLT,
  PAW,
  SHELL,
  SKULL,
  FLAKE,
  JINGLE,
  FLAME,
  FLOWER,
} from '../art/motifs';
import {
  geckoFoot,
  snowPaw,
  NILE,
  sandal,
  wolfPaw,
  sneaker,
  platform,
  stomper,
  bunnyShoe,
  sock,
} from '../art/garments';
import type { Item } from '../types';

// Drawn at the feet's size, soles at y 641. Only the left shoe is drawn; the right
// one is its reflection (components/DollSvg.tsx).

export const SHOES: Item[] = [
  { id: 'none', name: 'Bare Feet', color: C.pink },
  {
    id: 'witch',
    name: 'Witch Boots',
    theme: 'witch',
    color: C.black,
    draw: ({ color }) => stomper(color, { strap: C.coral, sole: C.coral, badge: F(MOON, '#F8DE98') }),
  },
  {
    id: 'fairy',
    name: 'Flower Shoes',
    theme: 'fairy',
    color: '#7DA873',
    draw: ({ color }) =>
      platform(color, { sole: C.cream, strap: C.gold, badge: at(0, 0, 0.85, FLOWER(C.cream, C.coral, false)) }),
  },
  {
    id: 'cat',
    name: 'Paw Boots',
    theme: 'cat',
    color: C.black,
    draw: ({ color }) => stomper(color, { badge: at(0, -2, 1, F(PAW, C.pink)) }),
  },
  {
    id: 'dog',
    name: 'Puppy Boots',
    theme: 'dog',
    color: '#A9714B',
    draw: ({ color }) => stomper(color, { trim: C.cream, sole: dk(color, 0.35), badge: F(PAW, C.cream) }),
  },
  {
    id: 'gothic',
    name: 'Platform Boots',
    theme: 'gothic',
    color: '#463A44',
    draw: ({ color }) => stomper(color, { trim: '#C9B9C4', sole: '#6A5A66', badge: SKULL() }),
  },
  {
    id: 'mermaid',
    name: 'Shell Sneakers',
    theme: 'mermaid',
    color: C.coral,
    draw: ({ color }) => sneaker(color, { badge: at(0, -2, 0.95, P(SHELL, C.cream, '', 2.5)) }),
  },
  {
    id: 'unicorn',
    name: 'Unicorn Shoes',
    theme: 'unicorn',
    color: '#FFF3E4',
    draw: ({ color }) => sock(C.gold) + platform(color, { sole: C.lav, strap: C.lav, badge: F(STAR(10), C.gold) }),
  },
  {
    id: 'ballerina',
    name: 'Ballet Shoes',
    theme: 'ballerina',
    color: '#F4A9B8',
    draw: ({ color }) =>
      platform(color, { sole: '#FBE3DF', strap: C.cream, badge: at(0, 0, 1, F(HEART, C.coral)) }) +
      L('M 238 516 L 284 536 M 284 516 L 238 536', INK, 11) +
      L('M 238 516 L 284 536 M 284 516 L 238 536', color, 5),
  },
  {
    id: 'hero',
    name: 'Hero Sneakers',
    theme: 'hero',
    color: C.red,
    draw: ({ color }) => sock(C.cream) + sneaker(color, { stripe: C.blue, badge: at(0, -2, 0.9, F(BOLT, C.gold)) }),
  },
  {
    id: 'bunny',
    name: 'Bunny Slippers',
    theme: 'bunny',
    color: '#FFF6EE',
    draw: ({ color }) => bunnyShoe(color, C.pink, C.coral),
  },
  {
    id: 'pharaoh',
    name: 'Gold Sandals',
    theme: 'pharaoh',
    color: NILE.gold,
    draw: ({ color, skin }) => sandal(skin, color, lt(color, 0.15), P(circ(0, 0, 9), NILE.teal, '', 3)),
  },
  {
    id: 'anubis',
    name: 'Black Sandals',
    theme: 'anubis',
    color: NILE.black,
    draw: ({ color, skin }) => sandal(skin, color, '#F6C65B', P(HEART, NILE.coral, '', 2.8)),
  },
  {
    id: 'astro',
    name: 'Moon Boots',
    theme: 'astro',
    color: '#F4F6FA',
    draw: ({ color }) =>
      sock('#9DB0CC') + stomper(color, { trim: '#9DB0CC', strap: C.coral, sole: '#8B97A8', badge: PLANET(C.lav) }),
  },
  {
    id: 'skater',
    name: 'Skate Shoes',
    theme: 'skater',
    color: '#4A4042',
    draw: ({ color }) =>
      sock(C.cream) +
      sneaker(color, { print: checks(106, 540, 10, 6, 13, INK), stripe: C.coral, badge: at(0, -2, 0.8, SMILE()) }),
  },
  {
    id: 'snow',
    name: 'Snow Boots',
    theme: 'snow',
    color: '#8E6CB8',
    draw: ({ color }) =>
      stomper(color, { sole: '#58ABA2', badge: at(0, 0, 0.9, FLAKE(C.cream)) }) +
      P(
        'M 232 548 q -10 -12 2 -18 q 2 -12 16 -8 q 10 -8 20 0 q 14 -4 18 8 q 12 8 2 18 q -14 10 -28 4 q -18 6 -30 -4 Z',
        C.cream,
      ),
  },
  {
    id: 'gothgirl',
    name: 'Strap Boots',
    theme: 'gothgirl',
    color: C.black,
    draw: ({ color }) =>
      sock('#8E6CB8') + stomper(color, { strap: '#8E6CB8', sole: '#5B4C57', badge: at(-6, -4, 0.85, F(BAT, C.lav)) }),
  },
  {
    id: 'zombie',
    name: 'Zombie Kicks',
    theme: 'zombie',
    color: '#77658C',
    draw: ({ color }) =>
      sock(C.cream) +
      sneaker(color, {
        toe: '#A8CF98',
        print: at(162, 576, 1.3, STITCH(), -12),
        badge: at(0, -2, 0.72, BRAIN(C.pink)),
      }),
  },
  {
    id: 'skeleton',
    name: 'Bony Boots',
    theme: 'skeleton',
    color: C.black,
    draw: ({ color }) =>
      sock(C.cream) +
      stomper(color, { sole: C.cream }) +
      L(
        'M 134 590 L 142 568 M 154 590 L 159 558 M 175 590 L 177 554 M 196 590 L 194 560 M 150 550 Q 176 536 202 552',
        '#FFF8EE',
        7.5,
      ),
  },
  {
    id: 'vampire',
    name: 'Vampire Shoes',
    theme: 'vampire',
    color: '#A82C42',
    draw: ({ color }) =>
      sock('#4A3A4C') +
      platform(color, { sole: '#4A3A4C', strap: '#4A3A4C', badge: at(0, -2, 0.62, P(BAT, '#3B3233', '', 3)) }),
  },
  {
    id: 'dracula',
    name: 'Fancy Boots',
    theme: 'dracula',
    color: C.black,
    draw: ({ color }) =>
      sock(C.cream) + stomper(color, { strap: '#C8343F', sole: '#8E3340', badge: F(STAR(11, 0.6, 8), C.gold) }),
  },
  {
    id: 'werewolf',
    name: 'Wolf Paws',
    theme: 'werewolf',
    color: '#8B7F88',
    draw: ({ color }) => wolfPaw(color),
  },
  {
    id: 'sugar',
    name: 'Rose Shoes',
    theme: 'sugar',
    color: C.black,
    draw: ({ color }) => platform(color, { sole: '#E8487F', strap: '#3FB5AC', badge: at(0, 0, 0.62, ROSE('#E8487F')) }),
  },
  {
    id: 'clown',
    name: 'Clown Shoes',
    theme: 'clown',
    color: '#F27FB2',
    draw: ({ color }) =>
      platform(color, {
        sole: against(color),
        badge: F('M 0 -17 L 13 0 L 0 17 L -13 0 Z', against(color)),
        strap: C.cream,
      }) + at(152, 536, 1.45, POMPOM(C.cream)),
  },
  {
    id: 'dragon',
    name: 'Dragon Claws',
    theme: 'dragon',
    color: '#DB4A40',
    draw: ({ color }) =>
      platform(color, { sole: '#F2B53F', strap: '#3FA58E' }) +
      L('M 134 588 q 12 -16 24 0 q 12 -16 24 0 M 146 570 q 12 -16 24 0 q 12 -16 24 0', '#F2B53F', 4) +
      [122, 160, 200]
        .map((x) => P(`M ${x} 598 q 13 -9 26 0 q 0 22 -13 31 q -13 -9 -13 -31 Z`, C.cream, '', 3.6))
        .join(''),
  },
  {
    id: 'ivy',
    name: 'Mossy Boots',
    theme: 'ivy',
    color: '#8A6A50',
    draw: ({ color }) =>
      platform(color, { sole: '#5B9A48', strap: '#6FAE4E' }) +
      at(150, 556, 1.35, IVY('#8CC063'), 50) +
      at(188, 548, 1.35, IVY('#6FAE4E'), -8) +
      at(166, 578, 1.2, IVY('#C9695A'), 16) +
      P(circ(206, 576, 6.5), '#8E5FC0', '', 3),
  },
  {
    id: 'bride',
    name: 'Stitched Boots',
    theme: 'bride',
    color: '#F6F1E7',
    draw: ({ color }) =>
      platform(color, { sole: '#5B4C57', strap: '#A83A52' }) +
      at(160, 570, 1.15, STITCH(INK, 3), -18) +
      at(262, 562, 1.05, ROSE('#5B4C57')),
  },
  {
    id: 'kimono',
    name: 'Geta Sandals',
    theme: 'kimono',
    color: '#D9574C',
    draw: ({ color }) =>
      // White socks with a split toe, on wooden soles with two teeth.
      P(
        'M 138 612 H 172 V 636 Q 172 641 167 641 H 143 Q 138 641 138 636 Z M 226 612 H 262 V 636 Q 262 641 257 641 H 231 Q 226 641 226 636 Z',
        '#8A5A3C',
      ) +
      P(
        'M 238 506 H 290 V 604 H 126 C 118 580 146 564 182 558 C 218 552 238 544 238 520 Z',
        '#FFFDF6',
        F('M 272 490 H 300 V 610 H 262 Z', INK, 0.1) + L('M 158 604 C 152 590 156 580 164 574', '#C9BBAE', 4),
      ) +
      P('M 158 600 C 158 578 170 564 188 556 L 254 600 H 232 L 190 574 C 180 580 176 590 176 602 Z', color) +
      P(
        'M 118 600 H 288 Q 296 600 296 608 V 612 Q 296 620 288 620 H 118 Q 110 620 110 612 V 608 Q 110 600 118 600 Z',
        '#C98F5E',
        F('M 100 612 H 300 V 624 H 100 Z', dk('#C98F5E', 0.18)),
      ),
  },
  {
    id: 'nutcracker',
    name: 'March Boots',
    theme: 'nutcracker',
    color: '#3A3440',
    draw: ({ color }) =>
      platform(color, { sole: '#D0433F', strap: C.gold, badge: P(circ(0, 0, 6), '#D0433F', '', 2.6) }),
  },
  {
    id: 'lizard',
    name: 'Gecko Feet',
    theme: 'lizard',
    color: '#7CC36A',
    draw: ({ color }) => geckoFoot(color, '#F2A23C'),
  },
  {
    id: 'leopard',
    name: 'Leopard Paws',
    theme: 'leopard',
    color: '#EEF2F8',
    draw: ({ color }) =>
      snowPaw(
        color,
        rosettes('#69758C', [
          [176, 560, 0, 1.2],
          [216, 556, 90, 1.1],
          [146, 588, 200, 1.1],
          [192, 590, 40, 1.1],
          [238, 588, 150, 1.2],
        ]),
      ),
  },

  {
    id: 'tree',
    name: 'Jingle Boots',
    theme: 'tree',
    color: '#D9504C',
    draw: ({ color }) => platform(color, { sole: '#FFFDF6', strap: '#4E9B5C', badge: JINGLE() }),
  },

  {
    id: 'claus',
    name: 'Cozy Boots',
    theme: 'claus',
    color: '#4A4048',
    draw: ({ color }) => stomper(color, { strap: '#FFFDF6', sole: '#D0433F' }),
  },
  {
    id: 'heels-pinkP',
    name: 'Pink Shoes',
    theme: 'pinkP',
    color: C.coral,
    draw: ({ color }) => platform(color, { strap: C.pink, badge: F(HEART, C.cream) }),
  },
  {
    id: 'heels-iceP',
    name: 'Ice Shoes',
    theme: 'iceP',
    color: '#8FC1DC',
    draw: ({ color }) =>
      platform(color, { sole: '#FFFFFF', strap: '#DDEFF7', badge: at(0, 0, 0.95, FLAKE('#FFFFFF')) }),
  },
  {
    id: 'heels-fireP',
    name: 'Fire Shoes',
    theme: 'fireP',
    color: '#CF4B3B',
    draw: ({ color }) => platform(color, { sole: C.gold, strap: '#F2A65A', badge: at(0, 1, 0.9, F(FLAME, C.gold)) }),
  },
  {
    id: 'heels-rainbowP',
    name: 'Rainbow Shoes',
    theme: 'rainbowP',
    color: C.cream,
    draw: ({ color }) =>
      platform(color, { sole: RAINBOW[4], strap: RAINBOW[0], badge: at(0, 0, 0.95, F(STAR(10), C.gold)) }),
  },
  {
    id: 'heels-midnightP',
    name: 'Midnight Boots',
    theme: 'midnightP',
    color: '#3D3A5E',
    draw: ({ color }) => stomper(color, { trim: C.gold, strap: C.lav, sole: '#8E86C4', badge: F(MOON, '#F6E7B8') }),
  },
  {
    id: 'heels-oceanP',
    name: 'Ocean Sneakers',
    theme: 'oceanP',
    color: '#4E97BE',
    draw: ({ color }) =>
      sock('#DDF0F4') +
      sneaker(color, {
        sole: '#FFF8EE',
        toe: '#DDF0F4',
        stripe: C.coral,
        badge: at(0, -2, 0.9, P(SHELL, C.cream, '', 2.5)),
      }),
  },
];
