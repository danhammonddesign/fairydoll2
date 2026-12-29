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

/** Stretch a skirt or dress out and down over the shoes, below y0. */
export const drape = (art: string, y0 = 372, kx = 1.2, ky = 1.23) =>
  `<g transform="translate(300 ${y0}) scale(${kx} ${ky}) translate(-300 ${-y0})">` +
  art.replace(INK_WIDTH, (_, w) => `stroke-width="${(w / Math.sqrt(kx * ky)).toFixed(2)}" data-i=""`) +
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
