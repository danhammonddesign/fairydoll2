import { C, INK, against, bandsFor, dk, lineOn } from './palette';
import { F, L, P, at, both, circ, flip } from './ink';
import { bow } from './motifs';

/**
 * How a hat sits. Hair has to make room for it: a `crown` just rests on top, a
 * `band` goes around the head, a `brim` covers the top of it, and a `hood`
 * covers everything but her face.
 */
export type HatFit = 'crown' | 'band' | 'brim' | 'hood';

export interface HairStyle {
  name: string;
  /** Where it is, for the menu buttons. */
  frame: string;
  /** Everything behind her head. `own` is the doll's natural colour. */
  back: (h: string, hat: HatFit | undefined, own: string) => string;
  /** The fringe. Without a skin colour there is no face under it. */
  front: (h: string, skin: string, own: string, hat?: HatFit) => string;
  /** Bows and tufts, for when nothing else is on her head. */
  top?: (h: string) => string;
  /** Hair swept off her forehead. */
  open?: boolean;
  /** Long strands in front of her ears. */
  locks?: boolean;
}

/** Tuck hair under a brim: nothing shows above it, beside the crown of the hat. */
export const tuck = (art: string, hat?: HatFit) =>
  hat === 'brim' && art
    ? `<clipPath id="brim"><path d="M -100 158 H 700 V 700 H -100 Z"/></clipPath><g clip-path="url(#brim)">${art}</g>`
    : art;

const covers = (hat?: HatFit) => hat === 'brim' || hat === 'hood';

// ------------------------------------------------------------------- fringes

const CAP = 'M 156 243 C 142 150 212 112 300 112 C 388 112 458 150 444 243 Z';
/** Straight across, with two little gaps. The right half can be another colour. */
const fringe = (h: string, skin: string, inside = '', lines = [196, 268, 300, 332, 404], right = h) => {
  const slits = [236, 364];
  const shade = (d: string) => (right === h ? F(d, dk(h, 0.15)) : F(d, INK, 0.16));
  return (
    P(
      CAP,
      h,
      inside +
        (right === h ? '' : F('M 300 100 H 460 V 260 H 300 Z', right)) +
        shade('M 150 246 C 170 236 200 230 300 230 C 400 230 430 236 450 246 Z') +
        shade('M 366 116 C 440 134 462 190 446 250 L 424 250 C 436 190 416 146 366 116 Z') +
        slits
          .map((x) => F(`M ${x - 7} 250 L ${x + (x < 300 ? 4 : -4)} 184 L ${x + 7} 250 Z`, skin || dk(h, 0.32)))
          .join(''),
    ) +
    slits.map((x) => L(`M ${x - 6} 241 L ${x + (x < 300 ? 4 : -4)} 186 L ${x + 6} 241`, INK, 3)).join('') +
    lines
      .map((x) =>
        L(
          `M ${x} 241 C ${x} 220 ${x + (300 - x) * 0.05} 206 ${x + (300 - x) * 0.1} ${192 + Math.abs(x - 300) * 0.12}`,
          lineOn(x < 300 ? h : right, 0.5),
          3.5,
        ),
      )
      .join('')
  );
};
const bangs = (h: string, skin: string) => fringe(h, skin);
const SHINE = 'M 366 116 C 440 134 462 190 446 250 L 424 250 C 436 190 416 146 366 116 Z';
const brows = (c: string) => both(P('M 214 226 C 220 214 242 212 252 220 C 244 230 224 234 214 226 Z', c, '', 2.5));
const swept = (h: string, skin: string) =>
  (skin && brows(dk(h, 0.35))) +
  P(
    'M 156 246 C 142 150 212 112 300 112 C 388 112 458 150 444 246 L 424 246 C 414 214 384 188 330 172 C 300 214 226 242 156 246 Z',
    h,
    F(SHINE, dk(h, 0.15)) + F('M 150 250 C 230 246 300 214 332 168 L 322 162 C 290 200 220 232 150 234 Z', dk(h, 0.15)),
  ) +
  L(
    'M 186 236 C 240 220 290 192 312 150 M 216 214 C 250 196 278 170 292 138 M 398 196 C 380 176 360 164 340 158',
    lineOn(h, 0.5),
    3.5,
  );
const parted = (h: string) =>
  P(
    'M 154 250 C 140 150 212 112 300 112 C 388 112 460 150 446 250 C 404 248 330 226 300 156 C 270 226 196 248 154 250 Z',
    h,
    F(SHINE, dk(h, 0.15)),
  ) +
  L(
    'M 300 156 V 114 M 190 238 C 230 224 262 196 280 160 M 410 238 C 370 224 338 196 320 160 M 178 200 C 210 184 240 160 254 134 M 422 200 C 390 184 360 160 346 134',
    lineOn(h, 0.5),
    3.5,
  );
const choppy = (h: string) =>
  P(
    'M 156 262 C 138 150 212 112 300 112 C 388 112 462 150 444 262 L 424 240 L 402 256 L 380 238 L 352 256 L 326 238 L 300 254 L 274 238 L 248 256 L 220 238 L 198 256 L 176 240 Z',
    h,
    F(SHINE, dk(h, 0.15)),
  ) +
  L(
    'M 220 232 C 222 200 240 176 262 158 M 274 230 C 276 206 284 186 294 172 M 326 230 C 324 206 316 186 306 172 M 380 232 C 378 200 360 176 338 158',
    lineOn(h, 0.5),
    3.5,
  );
const curly = (h: string) =>
  P(
    'M 156 243 C 142 150 212 112 300 112 C 388 112 458 150 444 243 Q 430 256 416 242 Q 400 260 382 244 Q 366 262 348 245 Q 326 262 300 246 Q 274 262 252 245 Q 234 262 218 244 Q 200 260 184 242 Q 170 256 156 243 Z',
    h,
  ) +
  L(
    'M 190 222 q 8 -14 20 -4 M 236 230 q 10 -14 22 -2 M 290 228 q 10 -14 22 -2 M 344 230 q 10 -14 22 -2 M 392 222 q 10 -12 20 0 M 224 180 q 10 -14 22 -2 M 290 172 q 10 -14 22 -2 M 352 182 q 10 -14 22 -2',
    lineOn(h),
    4,
  );

/** Combed back to a point over her nose. */
const peak = (h: string, skin: string) =>
  (skin && brows(dk(h, 0.2))) +
  P(
    'M 154 256 C 138 150 212 112 300 112 C 388 112 462 150 446 256 C 440 214 404 184 352 178 C 330 178 312 192 300 212 C 288 192 270 178 248 178 C 196 184 160 214 154 256 Z',
    h,
    F(SHINE, dk(h, 0.15)),
  ) +
  L(
    'M 300 206 C 296 170 298 140 300 116 M 264 178 C 262 156 270 134 280 120 M 336 178 C 338 156 330 134 320 120 M 212 192 C 212 166 228 142 246 128 M 388 192 C 388 166 372 142 354 128',
    lineOn(h, 0.5),
    3.5,
  );
/** Piled up tall, with a flash of white zigzagging up each side. Flat enough for a hat if she wears one. */
const beehive = (h: string, _skin: string, _own: string, hat?: HatFit) => {
  const tall = hat !== 'brim' && hat !== 'hood';
  return (
    P(
      tall
        ? 'M 154 256 C 144 206 166 168 178 130 C 192 76 246 42 300 42 C 354 42 408 76 422 130 C 434 168 456 206 446 256 C 430 208 380 186 300 186 C 220 186 170 208 154 256 Z'
        : 'M 154 256 C 138 150 212 112 300 112 C 388 112 462 150 446 256 C 430 208 380 186 300 186 C 220 186 170 208 154 256 Z',
      h,
      (tall ? F('M 350 30 C 410 70 440 170 446 250 H 470 V 20 H 350 Z', INK, 0.2) : '') +
        both(
          P(
            tall
              ? 'M 166 232 L 190 196 L 178 176 L 204 142 L 192 120 L 222 92 L 216 72 L 250 42 L 246 78 L 254 98 L 226 126 L 236 144 L 210 176 L 222 196 L 190 216 Z'
              : 'M 166 232 L 190 196 L 180 180 L 206 150 L 200 134 L 236 110 L 224 142 L 236 154 L 210 180 L 222 196 L 190 216 Z',
            '#FFF8EE',
            '',
            3.4,
          ),
        ),
    ) +
    L(
      tall
        ? 'M 280 176 C 268 150 290 132 276 108 C 266 92 282 78 279 64 M 322 176 C 334 150 312 132 324 108 C 334 92 318 78 321 64 M 300 172 C 294 150 306 134 300 112'
        : 'M 280 176 C 272 156 284 144 280 126 M 322 176 C 330 156 318 144 322 126',
      lineOn(h, 0.5),
      3.5,
    )
  );
};
/** Smooth rolls at the sides and a big one on top, for pinning flowers in. */
const rolled = (h: string, hat?: HatFit) =>
  covers(hat)
    ? lowBuns(h)
    : both(
        P(
          'M 178 170 C 128 176 96 222 98 268 C 100 312 134 336 172 330 L 200 250 Z',
          h,
          F('M 100 290 C 130 320 160 320 190 300 V 344 H 100 Z', dk(h, 0.22)),
        ) + L('M 168 196 C 136 206 118 238 120 270 M 172 226 C 154 236 142 256 144 282', lineOn(h, 0.5), 3.5),
      ) +
      P(
        'M 214 140 C 186 92 222 44 300 44 C 378 44 414 92 386 140 Z',
        h,
        F('M 350 40 C 396 66 410 100 380 146 H 420 V 40 Z', dk(h, 0.18)),
      ) +
      L(
        'M 234 118 C 222 90 250 66 284 62 M 366 118 C 378 90 350 66 316 62 M 262 112 C 262 94 280 82 300 82 C 320 82 338 94 338 112',
        lineOn(h, 0.5),
        3.5,
      );
const ragged = (h: string) =>
  P(
    'M 152 272 C 136 150 212 112 300 112 C 388 112 464 150 448 260 L 430 236 L 414 266 L 392 232 L 372 248 L 350 228 L 324 264 L 306 232 L 280 250 L 258 228 L 236 270 L 214 234 L 190 262 L 174 238 Z',
    h,
    F(SHINE, dk(h, 0.15)),
  ) +
  L(
    'M 236 238 C 236 204 250 180 268 160 M 206 224 C 208 196 220 176 236 160 M 322 236 C 322 208 316 186 308 172 M 372 226 C 370 200 356 178 340 162 M 410 236 C 408 206 394 182 378 166',
    lineOn(h, 0.5),
    3.5,
  );

const LOCK =
  'M 158 236 C 150 290 176 322 160 366 C 154 386 164 402 180 404 C 170 386 192 360 188 326 C 182 292 186 262 182 238 Z';
const lock = (h: string) => P(LOCK, h, F('M 186 236 C 180 290 192 330 176 400 L 200 400 L 200 236 Z', dk(h, 0.16)));
export const locks = (h: string) => both(lock(h));

// ------------------------------------------------------- behind her head

const underHair = (h: string) =>
  P('M 160 200 C 150 300 180 340 220 344 H 380 C 420 340 450 300 440 200 Z', dk(h, 0.32));
const wavy = (h: string) =>
  P(
    'M 166 170 C 112 214 138 276 116 326 C 94 372 124 408 104 444 C 98 474 126 494 150 480 C 168 498 196 492 202 468 Q 300 476 398 468 C 404 492 432 498 450 480 C 474 494 502 474 496 444 C 476 408 506 372 484 326 C 462 276 488 214 434 170 Z',
    h,
    F('M 176 230 H 424 C 440 330 420 420 460 510 H 140 C 180 420 160 330 176 230 Z', dk(h, 0.32)),
  ) + both(L('M 150 326 C 130 366 160 398 138 448 M 174 344 C 160 382 184 416 170 462', lineOn(h), 3.5));
const straight = (h: string) =>
  P(
    'M 160 190 C 138 300 136 400 126 478 H 214 V 330 H 386 V 478 H 474 C 464 400 462 300 440 190 Z',
    h,
    F('M 190 230 H 410 L 400 480 H 200 Z', dk(h, 0.25)),
  ) + both(L('M 160 330 C 152 380 160 420 152 470 M 182 340 C 176 390 184 430 178 470', lineOn(h), 3.5));
const bobB = (h: string) =>
  P(
    'M 160 190 C 126 262 118 326 138 372 C 160 392 196 388 220 376 H 380 C 404 388 440 392 462 372 C 482 326 474 262 440 190 Z',
    h,
    F('M 186 230 H 414 V 400 H 186 Z', dk(h, 0.3)),
  ) + both(L('M 158 300 C 148 330 152 354 160 372 M 178 330 C 172 350 176 366 182 378', lineOn(h), 3.5));
const pixB = (h: string) =>
  both(P('M 164 200 C 136 236 128 276 140 316 L 154 302 L 162 322 L 174 304 L 188 312 V 210 Z', h));
const ragsB = (h: string) =>
  P(
    'M 160 190 C 128 236 126 300 104 350 L 130 346 L 118 392 L 146 378 L 148 424 L 174 394 L 188 420 L 210 378 H 390 L 412 420 L 426 394 L 452 424 L 454 378 L 482 392 L 470 346 L 496 350 C 474 300 472 236 440 190 Z',
    h,
    F('M 186 230 H 414 V 430 H 186 Z', dk(h, 0.3)),
  ) + both(L('M 152 290 C 146 320 142 340 134 362 M 176 320 C 172 350 170 366 162 386', lineOn(h), 3.5));
const sleekB = (h: string) =>
  both(
    P(
      'M 164 200 C 138 236 132 280 146 318 C 160 314 176 308 188 296 V 210 Z',
      h,
      F('M 176 200 H 190 V 320 H 170 Z', dk(h, 0.25)),
    ),
  );
const bun = (h: string, x = 166, y = 134, r = 56) =>
  P(
    circ(x, y, r, r - 3),
    h,
    F(`M ${x - r} ${y + 8} Q ${x} ${y + r} ${x + r} ${y + 6} V ${y + r} H ${x - r} Z`, dk(h, 0.16)),
  ) +
  L(
    `M ${x - r * 0.6} ${y - r * 0.45} C ${x - 4} ${y - r * 0.7} ${x + r * 0.6} ${y - 10} ${x + r * 0.5} ${y + r * 0.5} M ${x - r * 0.75} ${y + 2} C ${x - 10} ${y - r * 0.4} ${x + r * 0.2} ${y} ${x + 4} ${y + r * 0.7}`,
    lineOn(h, 0.5),
    3.5,
  );
/** Where buns go when a hat needs the space: low, beside her chin. */
const lowBuns = (h: string) => both(bun(h, 130, 378, 42));
const highBuns = (h: string, hat?: HatFit) => (covers(hat) ? lowBuns(h) : both(bun(h)));
const seg = (h: string, x: number, y: number, rx: number, ry: number) =>
  P(
    circ(x, y, rx, ry),
    h,
    F(`M ${x - rx} ${y + 8} Q ${x} ${y + ry * 0.9} ${x + rx} ${y - 4} V ${y + ry} H ${x - rx} Z`, dk(h, 0.16)),
  ) + L(`M ${x - 14} ${y - 10} C ${x + 2} ${y - 14} ${x + 8} ${y} ${x - 4} ${y + 12}`, lineOn(h), 3.5);
const braid = (h: string[], tie: string) =>
  at(
    15.6,
    34,
    0.88,
    seg(h[0], 134, 318, 35, 32) +
      seg(h[1] || h[0], 126, 368, 33, 30) +
      seg(h[2] || h[0], 127, 416, 30, 27) +
      P('M 116 458 C 90 476 100 512 126 514 C 156 512 158 476 140 458 Z', h[3] || h[0]) +
      P('M 112 436 H 144 V 458 H 112 Z', tie),
  );
/** A plait from high up on her head, that swings out and hangs clear of her ears. */
const highBraid = (h: string[], tie: string, hat?: HatFit) =>
  at(
    hat === 'brim' ? 0 : 10,
    // Under a brim it comes out just below it.
    hat === 'brim' ? 22 : -34,
    1,
    seg(h[0], 140, 180, 33, 31) +
      seg(h[1], 106, 214, 32, 30) +
      seg(h[2], 90, 262, 30, 29) +
      seg(h[3], 90, 308, 28, 26) +
      P('M 78 354 C 54 372 62 406 90 408 C 118 406 126 372 102 354 Z', h[2]) +
      P('M 74 332 H 106 V 354 H 74 Z', tie),
  );
/** One long bunch, on her left. */
const tail = (h: string) =>
  P(
    'M 176 172 C 120 150 70 190 82 250 C 90 300 58 340 74 392 C 84 424 116 440 132 420 C 120 396 150 366 150 322 C 152 272 158 230 190 204 Z',
    h,
    F('M 160 200 C 140 260 150 330 116 420 L 160 430 V 200 Z', dk(h, 0.16)),
  ) +
  L('M 120 200 C 96 240 118 290 96 340 C 88 366 92 388 100 404 M 146 206 C 128 246 140 290 122 336', lineOn(h), 3.5);
const bunches = (h: string, hat?: HatFit) => both(hat === 'hood' ? at(45, 165, 0.72, tail(h)) : tail(h));
const ponytail = (h: string) =>
  P(
    'M 412 164 C 470 128 530 170 520 240 C 512 296 544 336 526 392 C 514 424 484 432 470 410 C 482 384 456 352 458 308 C 460 262 446 224 404 204 Z',
    h,
    F('M 520 190 C 500 260 530 330 500 424 H 560 V 190 Z', dk(h, 0.16)),
  ) +
  L(
    'M 462 180 C 502 214 480 280 500 336 C 508 364 504 388 494 404 M 440 194 C 474 228 462 274 478 322',
    lineOn(h),
    3.5,
  );
/** A cloud-shaped ring of `k` bumps. */
const puffRing = (cx: number, cy: number, rx: number, ry: number, k: number) => {
  const p = [...Array(k)].map((_, i) => {
    const a = (i / k) * 2 * Math.PI - Math.PI / 2;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
  const q = ((Math.PI * (rx + ry)) / k) * 0.62;
  return (
    `M ${p[0].map((v) => v.toFixed(1)).join(' ')} ` +
    p
      .slice(1)
      .concat([p[0]])
      .map(([x, y]) => `A ${q.toFixed(1)} ${q.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`)
      .join(' ') +
    ' Z'
  );
};
const afro = (h: string, hat?: HatFit) =>
  covers(hat)
    ? P(puffRing(300, 300, 184, 116, 15), h) +
      both(L('M 128 280 q 10 -16 24 -4 M 142 346 q 10 -16 24 -4', lineOn(h), 4))
    : P(puffRing(300, 236, 184, 186, 17), h) +
      L(
        'M 142 200 q 10 -16 24 -4 M 128 280 q 10 -16 24 -4 M 158 350 q 10 -16 24 -4 M 434 196 q 10 -16 24 -4 M 448 280 q 10 -16 24 -4 M 418 350 q 10 -16 24 -4 M 214 92 q 10 -16 24 -4 M 290 76 q 10 -16 24 -4 M 362 92 q 10 -16 24 -4',
        lineOn(h),
        4,
      );
const puff = (h: string) =>
  P(
    'M 150 176 C 120 184 98 164 104 140 C 80 124 88 92 114 90 C 120 60 158 54 172 76 C 200 66 224 90 214 114 C 232 136 218 166 192 166 C 184 180 164 186 150 176 Z',
    h,
  ) + L('M 126 116 q 8 -14 20 -6 M 158 96 q 14 -8 20 6 M 140 148 q 10 -12 22 -2 M 178 132 q 12 -8 16 6', lineOn(h), 4);
const puffs = (h: string, hat?: HatFit) => both(covers(hat) ? at(22, 240, 0.9, puff(h)) : puff(h));
const topBun = (h: string, hat?: HatFit) =>
  hat
    ? bun(h, hat === 'hood' ? 428 : 462, hat === 'hood' ? 374 : 330, 44)
    : bun(h, 300, 74, 48) +
      L('M 262 40 C 244 26 236 30 230 40 M 340 44 C 356 26 368 30 370 42', INK, 9) +
      L('M 262 40 C 244 26 236 30 230 40 M 340 44 C 356 26 368 30 370 42', h, 3.5);
const flame = (h: string) =>
  P(
    'M 214 176 C 160 196 96 172 92 116 C 90 92 104 78 104 78 C 108 96 120 100 128 96 C 116 70 130 40 156 26 C 154 48 166 58 176 60 C 180 46 190 38 202 34 C 198 62 238 90 232 140 Z',
    h,
    F('M 206 180 C 170 160 150 130 158 92 C 176 110 196 110 206 90 C 220 120 236 140 236 180 Z', C.gold),
  );
const curls = (h: string) =>
  both(
    P(
      'M 168 176 C 120 178 96 216 116 246 C 84 262 82 306 112 322 C 88 344 94 384 124 392 C 112 420 138 446 166 436 C 186 452 214 440 214 416 L 214 240 Z',
      h,
      F('M 186 240 H 230 V 460 H 176 C 200 400 180 320 186 240 Z', dk(h, 0.18)),
    ) +
      L(
        'M 128 226 q 6 -18 24 -14 M 116 290 q 8 -16 24 -8 q 10 10 0 20 M 126 366 q 8 -16 24 -8 q 10 10 0 20 M 160 414 q 4 -12 18 -10',
        lineOn(h),
        3.5,
      ),
  );

/** A lock of hair standing up on its own. */
const tuft = (h: string) => P('M 292 116 C 280 92 288 66 316 58 C 310 74 326 76 330 90 C 334 104 322 116 314 118 Z', h);

export const HAIR_STYLES = {
  longWavy: { name: 'Long Waves', frame: '93 101 414 400', back: wavy, front: bangs, locks: true },
  twinTails: {
    name: 'Pigtails',
    frame: '59 101 482 338',
    back: (h, hat) => bunches(h, hat) + underHair(h),
    front: bangs,
    locks: true,
    top: () => both(at(172, 184, 0.8, bow(C.coral), -20)),
  },
  afro: { name: 'Afro', frame: '92 28 416 418', back: afro, front: curly },
  ponytail: {
    name: 'Side Pony',
    frame: '143 101 399 332',
    back: (h, hat) => underHair(h) + (hat === 'hood' ? at(123, 165, 0.72, ponytail(h)) : ponytail(h)),
    front: swept,
    open: true,
    locks: true,
    top: () => at(414, 184, 0.85, bow(C.gold), 24),
  },
  braids: {
    name: 'Braids',
    frame: '87 101 426 396',
    back: (h) => both(braid([h], C.coral)) + underHair(h),
    front: bangs,
  },
  spaceBuns: {
    name: 'Space Buns',
    frame: '99 70 402 419',
    back: (h, hat) => highBuns(h, hat) + straight(h),
    front: bangs,
    locks: true,
  },
  bob: { name: 'Bob', frame: '117 101 366 296', back: bobB, front: bangs },
  pixie: { name: 'Pixie Cut', frame: '124 47 352 286', back: pixB, front: choppy, top: tuft },
  longStraight: { name: 'Long & Straight', frame: '115 101 370 388', back: straight, front: bangs },
  sideBraid: {
    name: 'Side Braid',
    frame: '87 101 369 396',
    back: (h) => underHair(h) + braid([h], C.lav),
    front: swept,
    open: true,
  },
  halfUp: {
    name: 'Big Bow',
    frame: '93 79 414 422',
    back: wavy,
    front: parted,
    open: true,
    top: () => at(300, 112, 1.25, bow('#C8453F')),
  },
  messyBun: {
    name: 'Top Bun',
    frame: '143 18 314 397',
    back: (h, hat) => topBun(h, hat) + underHair(h),
    front: choppy,
    locks: true,
  },
  puffs: { name: 'Puffs', frame: '79 52 442 212', back: puffs, front: curly },
  flame: {
    name: 'Flames',
    frame: '81 15 438 486',
    back: (h, hat) => (covers(hat) ? '' : both(flame(h))) + wavy(h),
    front: bangs,
    locks: true,
  },
  curls: {
    name: 'Curls',
    frame: '80 101 440 353',
    back: (h, hat) => (hat === 'hood' ? at(42, 100, 0.86, curls(h)) : curls(h)) + underHair(h),
    front: parted,
    open: true,
  },
  rainbow: {
    name: 'Rainbow Braids',
    frame: '87 70 426 427',
    back: (h, hat, own) => {
      const r = bandsFor(h, own);
      const [x, y, s] = covers(hat) ? [130, 378, 42] : [166, 134, 56];
      return (
        bun(r[0], x, y, s) +
        flip(bun(r[3], x, y, s)) +
        braid(r, C.gold) +
        flip(braid([r[4], r[3], r[2], r[1]], C.gold)) +
        underHair(h)
      );
    },
    front: (h, skin, own) =>
      fringe(
        h,
        skin,
        bandsFor(h, own)
          .map((c, i) => F(`M 300 90 L ${130 + i * 70} 260 H ${202 + i * 70} Z`, c))
          .join(''),
        [196, 268, 332, 404],
      ),
  },
  splitBraids: {
    name: 'Split Braids',
    frame: '58 88 484 296',
    // One side is her colour and the other is black, and they swap down each braid.
    back: (h, hat) => {
      const o = against(h);
      const plait = (c: string[], tie: string) => (hat === 'hood' ? braid(c, tie) : highBraid(c, tie, hat));
      return plait([h, o, h, o], o) + flip(plait([o, h, o, h], h)) + underHair(C.black);
    },
    front: (h, skin) => fringe(h, skin, '', [196, 268, 332, 404], against(h)) + L('M 300 112 V 240', INK, 3.5),
  },
  beehive: {
    name: 'Beehive',
    frame: '130 28 340 330',
    back: (h) => underHair(h),
    front: beehive,
    open: true,
  },
  kimonoBun: {
    name: 'Kimono Bun',
    frame: '88 34 424 316',
    back: (h, hat) => rolled(h, hat) + underHair(h),
    front: bangs,
  },
  messy: {
    name: 'Messy',
    frame: '92 60 416 376',
    back: ragsB,
    front: ragged,
    top: (h) =>
      P(
        'M 236 126 C 222 108 206 100 188 102 C 206 90 232 88 256 116 Z M 330 116 C 334 92 352 74 376 72 C 364 86 366 100 372 124 Z',
        h,
      ),
  },
  vampy: { name: 'Vampy', frame: '115 101 370 388', back: straight, front: peak, open: true },
  slick: { name: 'Slicked Back', frame: '124 100 352 230', back: sleekB, front: peak, open: true },
} satisfies Record<string, HairStyle>;
