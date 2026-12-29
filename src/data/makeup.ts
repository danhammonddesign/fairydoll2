import { C, INK, dk } from '../art/palette';
import { F, L, P, at, both, circ, ellipse } from '../art/ink';
import { HEART, STAR, MOON, SKULL, FLAKE, FLAME, WAVE, FLOWER, rainbowBadge } from '../art/motifs';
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
