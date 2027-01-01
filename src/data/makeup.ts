import { C, INK, dk, lt } from '../art/palette';
import { F, L, P, at, both, circ, ellipse } from '../art/ink';
import {
  rosettes,
  blossom,
  IVY,
  BAT,
  BOLT,
  PLANET,
  diamonds,
  HEART,
  STAR,
  MOON,
  SKULL,
  FLAKE,
  FLAME,
  WAVE,
  FLOWER,
  rainbowBadge,
} from '../art/motifs';
import { NILE } from '../art/garments';
import { SCARS, skullPaint, zombiePaint } from '../art/body';
import { PRINCESSES } from './themes';
import type { Item } from '../types';

// Everything here changes her face: see `FaceLook` in art/body.ts. The colour is
// her eyeshadow, or the main thing painted on.

const shade = (a: string, b?: string, o = 0.62) =>
  both(
    ellipse(230, 280, 50, 44, a, o) +
      (b ? F('M 176 262 C 184 238 214 232 240 238 C 224 252 226 282 188 302 Z', b, 0.75) : ''),
  );
const cheek = (g: string, s = 1, x = 226, y = 336) => at(x, y, s, g) + at(600 - x, y, s, g);
const whisk = (c: string) => both(L('M 244 331 L 204 324 M 246 340 L 210 343', c, 4));
const nose = (c: string, w = 10) =>
  P(`M ${300 - w} 303 H ${300 + w} Q ${300 + w - 1} 313 300 315 Q ${300 - w + 1} 313 ${300 - w} 303 Z`, c, '', 3);
const teeth =
  P('M 293 331 H 307 V 343 H 293 Z', '#FFFFFF', L('M 300 330 V 344', INK, 2.5), 3) +
  L(' M 286 327 Q 293 335 300 328 Q 307 335 314 327', INK, 4);
const mask = (c: string) =>
  F(
    'M 300 268 C 270 236 214 232 178 250 C 164 276 174 322 206 336 C 244 348 280 330 300 306 C 320 330 356 348 394 336 C 426 322 436 276 422 250 C 386 232 330 236 300 268 Z',
    c,
  ) +
  L(
    'M 300 268 C 270 236 214 232 178 250 C 164 276 174 322 206 336 C 244 348 280 330 300 306 C 320 330 356 348 394 336 C 426 322 436 276 422 250 C 386 232 330 236 300 268 Z',
    INK,
    4.5,
  );

/** Second eyeshadow, lips and what is on her cheeks, for each princess. */
const PAINTED: Record<string, { own: string; deep: string; lip: string; cheeks: string }> = {
  pinkP: { own: '#F49DB4', deep: '#E0708A', lip: '#E0566E', cheeks: P(HEART, C.coral, '', 2.4) },
  iceP: { own: '#BFE3F2', deep: '#7DBBDC', lip: '#D98AA0', cheeks: FLAKE(INK, 5.4) + FLAKE('#FFFFFF') },
  fireP: { own: '#F2A04E', deep: '#D8483A', lip: '#C93A2E', cheeks: P(FLAME, C.gold, '', 2.4) },
  rainbowP: { own: '#F5C369', deep: '#EF8E8A', lip: '#EF7F93', cheeks: at(0, -1, 0.95, rainbowBadge()) },
  midnightP: { own: '#8F86D0', deep: '#4B4775', lip: '#8E4F86', cheeks: P(MOON, '#F6E7B8', '', 2.4) },
  oceanP: { own: '#8FD0E0', deep: '#3F88B0', lip: '#E67A6E', cheeks: P(WAVE, '#5FB3C4', '', 2.4) },
};

export const MAKEUP: Item[] = [
  { id: 'none', name: 'Natural', color: C.pink },
  {
    id: 'witch',
    name: 'Witch Look',
    theme: 'witch',
    color: '#8E6CB8',
    face: (color) => ({
      under: shade(color, '#6B4B94'),
      lip: '#7F5A9E',
      over: cheek(P(MOON, '#F8DE98', '', 2.2), 0.8),
    }),
  },
  {
    id: 'fairy',
    name: 'Fairy Sparkle',
    theme: 'fairy',
    color: '#A6D59A',
    face: (color) => ({
      under: shade(color, '#F4B6C6'),
      lip: '#EE7F93',
      over:
        cheek(FLOWER(C.cream), 0.72) +
        both(at(190, 302, 0.5, F(STAR(12, 0.4, 4), '#FFFDF0')) + at(262, 336, 0.4, F(STAR(12, 0.4, 4), '#FFFDF0'))),
    }),
  },
  {
    id: 'cat',
    name: 'Kitty Face',
    theme: 'cat',
    frame: '182 208 236 206',
    color: C.pink,
    face: (color) => ({ mouth: 'cat', over: nose(color) + whisk(INK) }),
  },
  {
    id: 'dog',
    name: 'Puppy Face',
    theme: 'dog',
    frame: '182 208 236 206',
    color: '#A9714B',
    face: (color) => ({
      mouth: 'cat',
      freckles: true,
      under: ellipse(362, 284, 62, 56, color, 0.75),
      over: nose('#4A3330', 13) + P('M 293 335 H 307 V 342 Q 300 352 293 342 Z', '#EE7F86', '', 3),
    }),
  },
  {
    id: 'gothic',
    name: 'Dark Glam',
    theme: 'gothic',
    color: '#8A2F3C',
    face: (color) => ({
      under: shade(color, '#463A44', 0.7),
      lip: '#7A2036',
      blush: '#B0505E',
      over: both(P('M 226 324 C 234 335 233 345 226 345 C 219 345 218 335 226 324 Z', '#C8453F', '', 2.4)),
    }),
  },
  {
    id: 'skullcheeks',
    name: 'Skull Cheeks',
    theme: 'gothic',
    color: '#C9B3D9',
    face: (color) => ({ under: shade(color, '#8E7AA8', 0.6), lip: '#D9504A', over: cheek(SKULL(), 0.82) }),
  },
  {
    id: 'mermaid',
    name: 'Sea Shimmer',
    theme: 'mermaid',
    color: '#6FC7BA',
    face: (color) => ({
      under: shade(color, '#4A9FB5'),
      lip: '#EE7F72',
      over: both(
        [
          [214, 328],
          [229, 330],
          [244, 331],
          [222, 338],
          [237, 340],
        ]
          .map(([x, y]) => L(`M ${x - 7} ${y} a 7 7 0 0 0 14 0`, '#2F8A86', 3.2))
          .join(''),
      ),
    }),
  },
  {
    id: 'unicorn',
    name: 'Pastel Dream',
    theme: 'unicorn',
    color: '#F6B6CC',
    face: (color) => ({
      under: both(ellipse(230, 280, 54, 47, color, 0.9) + ellipse(228, 276, 48, 40, '#C9B0E8', 0.9)),
      lip: '#E58AB4',
      over:
        cheek(P(STAR(11, 0.52), C.gold, '', 2.2), 0.8, 216, 331) +
        both(
          [
            [234, 336],
            [248, 334],
          ]
            .map(([x, y]) => P(circ(x, y, 4), '#A9D8EE', '', 2.2))
            .join(''),
        ),
    }),
  },
  {
    id: 'ballerina',
    name: 'Soft Rose',
    theme: 'ballerina',
    color: '#F4A9B8',
    face: (color) => ({
      under: shade(color, undefined, 0.75),
      lip: '#E0566E',
      blush: '#EE6A78',
      over: cheek(F(HEART, '#E0566E'), 0.72),
    }),
  },
  {
    id: 'hero',
    name: 'Hero Mask',
    theme: 'hero',
    frame: '160 170 280 246',
    color: C.blue,
    face: (color) => ({ under: mask(color) }),
  },
  {
    id: 'bunny',
    name: 'Bunny Nose',
    theme: 'bunny',
    frame: '182 208 236 206',
    color: C.pink,
    face: (color) => ({ blush: '#F07F8E', over: nose(color, 8) + whisk('#8C6F6A') + teeth }),
  },
  {
    id: 'pharaoh',
    name: 'Queen Eyes',
    theme: 'pharaoh',
    frame: '182 208 236 206',
    color: NILE.teal,
    face: (color) => ({
      under: shade(color, lt(color, 0.35), 0.8),
      over: both(
        P('M 196 292 C 180 294 162 286 150 266 C 164 272 176 272 190 268 Z', INK, '', 3) +
          L('M 208 326 L 201 340 M 226 334 L 222 348', INK, 8) +
          at(250, 350, 0.5, F(HEART, NILE.coral)),
      ),
    }),
  },
  {
    id: 'anubis',
    name: 'Jackal Eyes',
    theme: 'anubis',
    frame: '182 208 236 206',
    color: NILE.coral,
    face: (color) => ({
      mouth: 'cat',
      under: shade(color, lt(color, 0.3), 0.75),
      over:
        nose(INK, 7) +
        both(
          P('M 196 288 C 180 290 164 284 152 268 C 166 272 178 270 192 264 Z', INK, '', 3) +
            L(
              'M 214 326 C 212 338 208 348 200 354 M 232 330 C 236 346 252 352 262 344 C 266 336 258 330 253 336',
              INK,
              5.5,
            ),
        ),
    }),
  },
  {
    id: 'astro',
    name: 'Cosmic Face',
    theme: 'astro',
    color: '#6C62B5',
    face: (color) => ({
      under: shade(color, dk(color, 0.4), 0.7),
      lip: '#C76BA8',
      over:
        at(222, 337, 0.85, PLANET('#8FD0E0')) +
        at(378, 336, 0.85, P(STAR(12, 0.5), C.gold, '', 2.4)) +
        both(F(circ(250, 334, 2.6) + circ(243, 344, 2), '#FFFDF0')),
    }),
  },
  {
    id: 'skater',
    name: 'Tough Cookie',
    theme: 'skater',
    frame: '182 208 236 206',
    color: C.pink,
    face: (color) => ({
      freckles: true,
      blush: '#EE6A78',
      under: shade(color, undefined, 0.4),
      over:
        at(
          300,
          303,
          1,
          P(
            'M -26 -8 H 26 Q 34 -8 34 0 Q 34 8 26 8 H -26 Q -34 8 -34 0 Q -34 -8 -26 -8 Z',
            '#F6C9A0',
            F('M -9 -12 H 9 V 12 H -9 Z', '#FFF6EA'),
            3,
          ) + F([-5, 0, 5].map((x) => circ(x, -2.5, 1.2) + circ(x, 3, 1.2)).join(''), INK),
          -6,
        ) + at(380, 337, 0.7, P(BOLT, C.gold, '', 2.8)),
    }),
  },
  {
    id: 'snow',
    name: 'Snow Cheeks',
    theme: 'snow',
    color: '#58ABA2',
    face: (color) => ({
      blush: '#E8526A',
      under: ellipse(300, 306, 13, 8, '#E8526A', 0.45),
      over: both(L('M 206 328 L 246 334', color, 6) + L('M 208 339 L 244 344', '#FFFDF6', 6)),
    }),
  },
  {
    id: 'gothgirl',
    name: 'Midnight Goth',
    theme: 'gothgirl',
    color: '#8E6CB8',
    face: (color) => ({
      under: shade(color, '#3B3233', 0.8),
      lip: '#4A2A3E',
      blush: '#A77BB5',
      over: at(226, 337, 0.8, P(HEART, '#3B3233', '', 2)) + at(376, 334, 0.62, P(BAT, '#3B3233', '', 2)),
    }),
  },
  {
    id: 'zombie',
    name: 'Zombie Face',
    theme: 'zombie',
    color: '#7FAE6E',
    face: (color) => ({
      paint: zombiePaint(color),
      scars: SCARS,
      under: shade(color, '#77658C', 0.6),
      mouth: 'crooked',
      blush: color,
    }),
  },
  {
    id: 'skeleton',
    name: 'Skull Face',
    theme: 'skeleton',
    color: C.black,
    face: (color) => ({ paint: F('M 0 0 H 600 V 600 H 0 Z', '#FFF8EE', 0.92) + skullPaint(color), mouth: 'stitched' }),
  },
  {
    id: 'vampire',
    name: 'Vampire Kiss',
    theme: 'vampire',
    color: '#C8343F',
    face: (color) => ({
      under: shade(color, '#3B3233', 0.7),
      lip: '#B3202F',
      fangs: true,
      over: at(372, 337, 0.6, P(BAT, '#3B3233', '', 2), 8) + at(226, 337, 0.75, P(HEART, color, '', 2.4)),
    }),
  },
  {
    id: 'dracula',
    name: 'Dracula Face',
    theme: 'dracula',
    color: '#8E7AA8',
    face: (color) => ({
      paint: F('M 0 0 H 600 V 600 H 0 Z', '#EDE8F2', 0.55),
      under: shade(color, dk(color, 0.5), 0.6),
      fangs: true,
      blush: '#B79AC4',
      over: both(P('M 178 248 C 200 236 240 240 268 262 C 238 254 206 252 184 262 Z', '#3B3233', '', 3)),
    }),
  },
  {
    id: 'werewolf',
    name: 'Wolf Face',
    theme: 'werewolf',
    frame: '182 208 236 206',
    color: '#8B7F88',
    face: (color) => ({
      mouth: 'cat',
      fangs: true,
      paint: both(
        F(
          'M 160 240 H 214 L 196 262 L 206 272 L 190 290 L 204 302 L 194 318 L 214 326 L 208 344 L 232 350 L 220 370 H 150 Z',
          color,
        ),
      ),
      under: shade(color, dk(color, 0.4), 0.5),
      over: nose('#3B3233', 13) + whisk('#3B3233'),
    }),
  },
  {
    id: 'sugar',
    name: 'Sugar Skull',
    theme: 'sugar',
    frame: '150 186 300 200',
    color: '#3FB5AC',
    eyes: { style: 'hearts', color: '#E8487F' },
    face: (color) => ({
      mouth: 'stitched',
      blush: '#F09BB4',
      paint:
        F('M 0 0 H 600 V 600 H 0 Z', '#FFF8EE', 0.94) +
        // A ring of petals around each eye.
        both(
          [...Array(14)]
            .map((_, i) => {
              const a = (i / 14) * 2 * Math.PI;
              return P(
                circ(+(238 + 46 * Math.cos(a)).toFixed(1), +(286 + 41 * Math.sin(a)).toFixed(1), 11.5),
                i % 2 ? color : lt(color, 0.45),
                '',
                2.6,
              );
            })
            .join('') +
            ellipse(238, 286, 47, 42, dk(color, 0.35)) +
            F(circ(262, 345, 2.8) + circ(251, 349, 2.2) + circ(188, 334, 3) + circ(183, 322, 2.2), '#E8487F'),
        ) +
        // For girls with no fringe.
        at(300, 214, 1.15, FLOWER('#E8487F', C.gold)) +
        both(
          L('M 278 214 C 262 206 252 214 256 222 C 260 228 268 224 266 219', color, 3.5) +
            F(circ(244, 214, 2.6), '#F6A32D'),
        ) +
        at(300, 246, 0.7, F(HEART, '#E8487F')),
      over: at(300, 309, 0.85, `<g transform="rotate(180)">${F(HEART, INK)}</g>`),
    }),
  },
  {
    id: 'clown',
    name: 'Clown Face',
    theme: 'clown',
    frame: '172 212 256 196',
    color: '#F27FB2',
    face: (color) => ({
      lip: '#2E2624',
      blush: color,
      paint: F('M 0 0 H 600 V 600 H 0 Z', '#FFF8EE', 0.92),
      // A big diamond around one eye, and a jester's checks all over the other side.
      scars:
        F('M 242 200 L 293 288 L 247 356 L 184 288 Z', '#3B3233') +
        diamonds('#3B3233', 28, 40, 357, 210, 470, 400) +
        at(-14, 20, 1, diamonds(color, 28, 40, 357, 170, 470, 400)),
      over:
        P(circ(300, 308, 10), color, F('M 292 312 Q 302 318 310 304 V 322 H 290 Z', dk(color, 0.2)), 3.5) +
        ellipse(297, 304, 2.6, 2.6, '#FFFFFF') +
        both(L('M 290 332 Q 278 334 269 322 M 264 327 L 274 319', INK, 4)),
    }),
  },
  {
    id: 'dragon',
    name: 'Dragon Face',
    theme: 'dragon',
    frame: '162 208 276 180',
    color: '#DB4A40',
    face: (color) => ({
      fangs: true,
      under: shade(color, '#F2B53F', 0.6),
      over:
        cheek(P(circ(0, 0, 6), '#F2B53F', '', 2.8), 1, 214, 330) +
        cheek(P(circ(0, 0, 6), color, '', 2.8), 1, 230, 340) +
        cheek(P(circ(0, 0, 6), '#F2B53F', '', 2.8), 1, 247, 347) +
        nose(color, 11),
    }),
  },
  {
    id: 'ivy',
    name: 'Ivy Face',
    theme: 'ivy',
    frame: '162 208 276 180',
    color: '#6FAE4E',
    eyes: { style: 'cat', color: '#A6D04E' },
    face: (color) => ({
      lip: '#4E7F3B',
      blush: '#5B9A48',
      paint:
        F('M 0 0 H 600 V 600 H 0 Z', lt(color, 0.45), 0.8) +
        both(F('M 150 200 H 226 C 206 246 200 300 226 372 H 150 Z', color, 0.6)),
      scars: both(
        L('M 184 236 C 196 290 206 330 250 366', '#3F6B34', 5) +
          at(206, 336, 0.95, IVY('#5B9A48'), 40) +
          at(236, 350, 0.85, IVY('#C9695A'), -20),
      ),
    }),
  },
  {
    id: 'bride',
    name: 'Stitched Face',
    theme: 'bride',
    frame: '162 208 276 180',
    color: '#6E5A78',
    face: (color) => ({
      lip: '#7A2740',
      blush: '#8FB08A',
      paint: F('M 0 0 H 600 V 600 H 0 Z', '#CFE3BE', 0.88),
      scars: SCARS,
      under: shade(color, dk(color, 0.3), 0.6),
    }),
  },
  {
    id: 'kimono',
    name: 'Blossom Face',
    theme: 'kimono',
    frame: '162 208 276 180',
    color: '#EE7F9B',
    face: (color) => ({
      lip: '#D0333F',
      blush: '#F39BAE',
      under: shade(lt(color, 0.25), '#D0333F', 0.55),
      over: at(388, 334, 0.85, blossom(color), 12) + at(410, 318, 0.5, blossom('#FFF1F4'), 40),
    }),
  },
  {
    id: 'nutcracker',
    name: 'Soldier Face',
    theme: 'nutcracker',
    frame: '162 208 276 180',
    color: '#E8604F',
    face: (color) => ({
      // Round painted cheeks, a wooden jaw and a curly white moustache.
      paint: both(ellipse(224, 337, 19, 17, color, 0.85)) + L('M 281 336 V 380 M 319 336 V 380', INK, 3.5),
      over:
        P(
          'M 283 328 H 317 V 345 H 283 Z',
          '#FFFFFF',
          L('M 294 326 V 348 M 306 326 V 348 M 280 336.5 H 320', INK, 2.4),
          3.2,
        ) +
        P(
          'M 300 318 C 288 310 272 314 266 322 C 260 328 252 326 254 318 C 242 328 252 340 268 337 C 282 335 292 330 300 325 C 308 330 318 335 332 337 C 348 340 358 328 346 318 C 348 326 340 328 334 322 C 328 314 312 310 300 318 Z',
          '#FFFDF6',
          '',
          3.4,
        ),
    }),
  },
  {
    id: 'lizard',
    name: 'Lizard Face',
    theme: 'lizard',
    frame: '162 208 276 180',
    color: '#7CC36A',
    eyes: { style: 'snake', color: '#F2A23C' },
    face: (color) => {
      const deep = dk(color, 0.3);
      return {
        paint: both(
          F('M 150 236 H 196 C 184 262 186 300 206 330 C 216 344 226 352 232 372 H 150 Z', color) +
            L(
              'M 164 280 q 8 8 16 0 M 170 300 q 8 8 16 0 M 178 320 q 8 8 16 0 M 192 336 q 8 8 16 0 M 176 336 q 8 8 16 0',
              deep,
              3,
            ) +
            F(circ(220, 352, 4), '#F2A23C'),
        ),
        under: shade(color, '#F2A23C', 0.55),
        over: F(circ(295, 308, 2.6) + circ(305, 308, 2.6), deep),
      };
    },
  },
  {
    id: 'leopard',
    name: 'Leopard Face',
    theme: 'leopard',
    frame: '162 208 276 180',
    color: '#69758C',
    eyes: { style: 'cat', color: '#6FB7DE' },
    face: (color) => ({
      mouth: 'cat',
      paint: both(
        rosettes(color, [
          [186, 330, 20, 0.75],
          [206, 352, 140, 0.7],
          [174, 304, 260, 0.6],
        ]),
      ),
      under: shade('#BFDDF0', color, 0.5),
      over: nose('#F08FA5', 11) + whisk(color),
    }),
  },

  {
    id: 'tree',
    name: 'Merry Face',
    theme: 'tree',
    frame: '162 208 276 180',
    color: '#4E9B5C',
    eyes: { style: 'sparkle', color: '#5FA85A' },
    face: (color) => ({
      lip: '#D9504C',
      blush: '#E4524E',
      under: shade(color, C.gold, 0.6),
      over:
        both(at(224, 336, 0.75, FLAKE('#FFFFFF', 3.4))) +
        P(circ(300, 306, 7.5), '#E4524E', F(circ(297.5, 303.5, 2.4), '#FFFFFF'), 3),
    }),
  },

  {
    id: 'claus',
    name: 'Rosy Glasses',
    theme: 'claus',
    frame: '162 208 276 180',
    color: C.gold,
    face: (color) => ({
      lip: '#D0433F',
      blush: '#E4524E',
      over:
        both(
          F(circ(236, 290, 51), '#FFFFFF', 0.1) +
            L(circ(236, 290, 51), INK, 12) +
            L(circ(236, 290, 51), color, 5.5) +
            L('M 204 268 C 208 260 214 254 222 250', '#FFFFFF', 4.5),
        ) +
        L('M 287 288 Q 300 278 313 288', INK, 12) +
        L('M 287 288 Q 300 278 313 288', color, 5.5),
    }),
  },
  ...PRINCESSES.map((p): Item => {
    const { own, deep, lip, cheeks } = PAINTED[p.id];
    return {
      id: `face-${p.id}`,
      name: `${p.short} Face`,
      theme: p.id,
      color: own,
      face: (color) => ({ under: shade(color, color === own ? deep : dk(color, 0.3)), lip, over: cheek(cheeks, 0.85) }),
    };
  }),
];
