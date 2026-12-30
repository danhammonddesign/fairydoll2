import { INK } from './palette';

// The drawing tools. Every piece of art is a string of SVG, built from a handful
// of short helpers so that a drawing reads as a list of shapes:
//
//   P  a shape with an ink outline, and shading that stays inside the lines
//   F  a flat fill, no outline
//   L  a line
//   at / both / flip  move a drawing, mirror it, or do both sides at once

/** Short and always the same for the same shape, so repeats can share it. */
export function idFor(text: string): string {
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    a = Math.imul(a ^ ch, 2654435761);
    b = Math.imul(b ^ ch, 1597334677);
  }
  return 'c' + (a >>> 0).toString(36) + (b >>> 0).toString(36);
}

export const F = (d: string, fill: string, opacity = 1) =>
  `<path d="${d}" fill="${fill}"${opacity === 1 ? '' : ` opacity="${opacity}"`}/>`;

/** `data-i` marks ink, whose width is evened out by `fit`. */
export const L = (d: string, color = INK, w = 4) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}"${color === INK ? ' data-i=""' : ''}/>`;

export function P(d: string, fill: string, inside = '', w = 4.5): string {
  if (!inside) return F(d, fill) + L(d, INK, w);
  const id = idFor(d);
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>${F(d, fill)}<g clip-path="url(#${id})">${inside}</g>${L(d, INK, w)}`;
}

/** Path for a circle or ellipse. */
export const circ = (x: number, y: number, rx: number, ry = rx) =>
  `M ${x - rx} ${y} A ${rx} ${ry} 0 1 1 ${x + rx} ${y} A ${rx} ${ry} 0 1 1 ${x - rx} ${y} Z`;

export const ellipse = (x: number, y: number, rx: number, ry: number, fill: string, opacity = 1) =>
  F(circ(x, y, rx, ry), fill, opacity);

export const flip = (art: string) => `<g transform="translate(600 0) scale(-1 1)">${art}</g>`;
export const both = (art: string) => art + flip(art);
export const at = (x: number, y: number, scale: number, art: string, turn = 0) =>
  `<g transform="translate(${x} ${y})${turn ? ` rotate(${turn})` : ''}${scale === 1 ? '' : ` scale(${scale})`}">${art}</g>`;

/** An arm: a thick line of skin with ink around it. */
export const limb = (d: string, skin: string, w = 20) =>
  skin && `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 9}" data-o="${w}"/>` + L(d, skin, w);

/** The same small drawing scattered about: [x, y, turn, scale]. */
export const spread = (d: string, color: string, spots: number[][], scale = 1) =>
  spots.map(([x, y, turn = 0, s = 1]) => at(x, y, scale * s, F(d, color), turn)).join('');

export const dots = (spots: number[][], color: string) => spots.map(([x, y, r]) => ellipse(x, y, r, r, color)).join('');

const INK_WIDTH = /stroke-width="([\d.]+)" data-i=""/g;
const LIMB_WIDTH = /stroke-width="[\d.]+" data-o="([\d.]+)"/g;

/**
 * Resize a drawing about the point (x, y), landing it on (X, Y), and thin or
 * thicken its ink to match, so lines are one weight all over the doll.
 */
export const fit = (k: number, x: number, y: number, X: number, Y: number) => (art: string) =>
  art &&
  `<g transform="translate(${X} ${Y}) scale(${k}) translate(${-x} ${-y})">` +
    art
      .replace(INK_WIDTH, (_, w) => `stroke-width="${(w / k).toFixed(2)}"`)
      .replace(LIMB_WIDTH, (_, w) => `stroke-width="${(+w + 9 / k).toFixed(2)}"`) +
    '</g>';

/**
 * How far cloth moves at a point on her body to settle on her shoes: down over
 * her ankles, and up where it rests on her toes. Nothing happens at the waist.
 */
function settle(x: number, y: number): number {
  const down = Math.min(1.15, Math.max(0, (y - 445) / 110));
  const to = y + down ** 1.2 * (13 - 23 * Math.min(1.3, ((x - 300) / 136) ** 2));
  // Below every hem: patterns run on down there, so that they always reach the edge.
  if (y > 582) return 60;
  // Points don't hang down over her soles.
  return (to > 582 ? 582 + (to - 582) * 0.4 : to) - y;
}

type Move = (x: number, y: number) => number;
const ARGS: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, A: 7, Z: 0 };

/** Bend an outline by moving its points up or down. Straight lines become curves. */
function bend(d: string, move: Move): string {
  const n = (v: number) => +v.toFixed(1);
  const at = (x: number, y: number) => `${n(x)} ${n(y + move(x, y))}`;
  let [x, y, x0, y0, cx, cy] = [0, 0, 0, 0, 0, 0];
  const curve = (qx: number, qy: number, tx: number, ty: number) => {
    // Move the middle of the curve, not its control point.
    const [mx, my] = [(x + 2 * qx + tx) / 4, (y + 2 * qy + ty) / 4];
    const lift = 2 * move(mx, my) - (move(x, y) + move(tx, ty)) / 2;
    [cx, cy, x, y] = [qx, qy, tx, ty];
    return `Q ${n(qx)} ${n(qy + lift)} ${at(tx, ty)}`;
  };
  const out: string[] = [];
  for (const [, letter, rest] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const kind = letter.toUpperCase();
    const all = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number);
    const size = ARGS[kind];
    if (!size) {
      out.push('Z');
      [x, y] = [x0, y0];
      continue;
    }
    for (let i = 0; i < all.length; i += size) {
      const [ox, oy] = letter === kind ? [0, 0] : [x, y];
      const a = all.slice(i, i + size);
      if (kind !== 'Q' && kind !== 'T') [cx, cy] = [NaN, NaN];
      if (kind === 'M' && i === 0) {
        [x, y] = [x0, y0] = [a[0] + ox, a[1] + oy];
        out.push(`M ${at(x, y)}`);
      } else if (kind === 'M' || kind === 'L' || kind === 'H' || kind === 'V') {
        const tx = kind === 'V' ? x : a[0] + ox;
        const ty = kind === 'H' ? y : a[kind === 'V' ? 0 : 1] + oy;
        if (Math.abs(tx - x) > 20) out.push(curve((x + tx) / 2, (y + ty) / 2, tx, ty));
        else {
          [x, y] = [tx, ty];
          out.push(`L ${at(x, y)}`);
        }
        [cx, cy] = [NaN, NaN];
      } else if (kind === 'Q') {
        out.push(curve(a[0] + ox, a[1] + oy, a[2] + ox, a[3] + oy));
      } else if (kind === 'T') {
        const [qx, qy] = Number.isNaN(cx) ? [x, y] : [2 * x - cx, 2 * y - cy];
        out.push(curve(qx, qy, a[0] + ox, a[1] + oy));
      } else if (kind === 'C') {
        out.push(`C ${at(a[0] + ox, a[1] + oy)} ${at(a[2] + ox, a[3] + oy)} ${at(a[4] + ox, a[5] + oy)}`);
        [x, y] = [a[4] + ox, a[5] + oy];
      } else {
        [x, y] = [a[5] + ox, a[6] + oy];
        out.push(`A ${a.slice(0, 5).join(' ')} ${at(x, y)}`);
      }
    }
  }
  return out.join(' ');
}

/** The same, for an outline on her body. */
export const settled = (d: string) => bend(d, settle);

const hung = new Map<string, string>();
/**
 * Let a drawing hang: its own shapes bend, and little pictures on it just move
 * along. `y0` and the scales say how it will be stretched afterwards.
 */
export function hang(art: string, y0 = 0, kx = 1, ky = 1): string {
  const key = `${y0} ${kx} ${ky} ${art}`;
  const known = hung.get(key);
  if (known !== undefined) return known;
  const mark = idFor(`${y0} ${kx} ${ky}`).slice(0, 5);
  /** One for each open group: how far down it is, or null inside a picture. */
  const open: (number | null)[] = [0];
  const done = art.replace(/<(\/?)(\w+)([^>]*)>/g, (tag, close: string, name: string, rest: string) => {
    if (close) {
      if (name === 'g') open.pop();
      return tag;
    }
    const down = open[open.length - 1];
    if (name === 'g') {
      const spot = rest.match(/transform="translate\((-?[\d.]+) (-?[\d.]+)\)(.*?)"/);
      if (down === null || !spot || spot[3] === ' scale(-1 1)') {
        open.push(down);
        return down === null ? tag : tag.replace(/url\(#(\w+)\)/, `url(#$1${mark})`);
      }
      const [x, y] = [+spot[1], +spot[2]];
      if (x === 0 && !spot[3]) {
        open.push(down + y);
        return tag;
      }
      open.push(null);
      const dy = settle(300 + (x - 300) * kx, y0 + (y + down - y0) * ky) / ky;
      return tag.replace(spot[0], `transform="translate(${x} ${(y + dy).toFixed(1)})${spot[3]}"`);
    }
    if (down === null) return tag;
    return tag.replace(/ id="(\w+)"/, ` id="$1${mark}"`).replace(/ d="([^"]*)"/, (_, d: string) => {
      const move: Move = (x, y) => settle(300 + (x - 300) * kx, y0 + (y + down - y0) * ky) / ky;
      return ` d="${bend(d, move)}"`;
    });
  });
  if (hung.size > 600) hung.clear();
  hung.set(key, done);
  return done;
}

/** Stretch a skirt or dress out and down below y0, and let it settle over the shoes. */
export const drape = (art: string, y0 = 372, kx = 1.2, ky = 1.23) =>
  `<g transform="translate(300 ${y0}) scale(${kx} ${ky}) translate(-300 ${-y0})">` +
  hang(art, y0, kx, ky).replace(
    INK_WIDTH,
    (_, w) => `stroke-width="${(w / Math.sqrt(kx * ky)).toFixed(2)}" data-i=""`,
  ) +
  '</g>';

/** Flare an outline: the lower a point is below y0, the further out it goes. */
export function flare(d: string, y0: number, y1: number, k: number, ky = 1): string {
  let command = '';
  let x: number | null = null;
  let y = 0;
  const out: string[] = [];
  const wide = (v: number) => (300 + (v - 300) * (1 + k * Math.max(0, (y - y0) / (y1 - y0)))).toFixed(1);
  for (const token of d.match(/[A-Z]|-?[\d.]+/g)!) {
    if (/[A-Z]/.test(token)) {
      command = token;
      x = null;
      out.push(token);
    } else if (command === 'H') {
      out.push(wide(+token));
    } else if (command === 'V') {
      y = +token;
      out.push((y0 + (y - y0) * ky).toFixed(1));
    } else if (x === null) {
      x = +token;
    } else {
      y = +token;
      out.push(wide(x), (y0 + (y - y0) * ky).toFixed(1));
      x = null;
    }
  }
  return out.join(' ');
}
