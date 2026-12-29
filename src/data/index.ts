import type { CategoryId, Doll, Item, Outfit, WearableId } from '../types';
import { DOLLS } from './dolls';
import { HATS } from './hats';
import { SHIRTS } from './shirts';
import { PANTS } from './pants';
import { DRESSES } from './dresses';
import { ACCESSORIES } from './accessories';
import { MAKEUP } from './makeup';
import { SHOES } from './shoes';
import { EYE_COLORS, HAIR_COLORS, NATURAL } from './looks';
import { THEMES } from './themes';

export { DOLLS, HATS, SHIRTS, PANTS, DRESSES, ACCESSORIES, MAKEUP, SHOES, THEMES };
export { themeOf } from './themes';

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
  items: Item[];
  /** Region of the doll shown in this category's preview buttons. */
  thumb: string;
}

/** Dolls and costumes aren't single garments, so they get stand-in item lists. */
const DOLL_ITEMS: Item[] = DOLLS.map((d) => ({ id: d.id, name: d.name, color: d.hair }));
const COSTUME_ITEMS: Item[] = THEMES.map((t) => ({ id: t.id, name: t.name, theme: t.id, color: t.color }));

export const CATEGORIES: Category[] = [
  { id: 'doll', label: 'Doll', emoji: '👧', items: DOLL_ITEMS, thumb: '78 0 144 160' },
  { id: 'hair', label: 'Hair', emoji: '💇‍♀️', items: HAIR_COLORS, thumb: '62 -6 176 200' },
  { id: 'eyes', label: 'Eyes', emoji: '👀', items: EYE_COLORS, thumb: '94 62 112 90' },
  { id: 'costume', label: 'Costumes', emoji: '👸', items: COSTUME_ITEMS, thumb: '20 -32 260 480' },
  { id: 'hat', label: 'Hats', emoji: '👑', items: HATS, thumb: '56 -34 188 188' },
  { id: 'dress', label: 'Dresses', emoji: '👗', items: DRESSES, thumb: '48 150 204 220' },
  { id: 'shirt', label: 'Shirts', emoji: '👚', items: SHIRTS, thumb: '72 150 156 160' },
  { id: 'pants', label: 'Pants', emoji: '👖', items: PANTS, thumb: '64 232 172 160' },
  { id: 'shoes', label: 'Shoes', emoji: '👟', items: SHOES, thumb: '84 330 132 116' },
  { id: 'accessory', label: 'Extras', emoji: '🧚', items: ACCESSORIES, thumb: '4 44 292 348' },
  { id: 'makeup', label: 'Makeup', emoji: '💄', items: MAKEUP, thumb: '94 56 112 112' },
];

export const ITEMS: Record<WearableId, Item[]> = {
  hat: HATS,
  shirt: SHIRTS,
  pants: PANTS,
  dress: DRESSES,
  accessory: ACCESSORIES,
  makeup: MAKEUP,
  shoes: SHOES,
};

const WEARABLES = Object.keys(ITEMS) as WearableId[];

/** The pieces that make up a premade costume. */
const COSTUME_PARTS: WearableId[] = ['dress', 'hat', 'accessory', 'makeup', 'shoes'];

export const isWearable = (cat: CategoryId): cat is WearableId => cat in ITEMS;

export function findItem(cat: WearableId, id: string): Item | undefined {
  return ITEMS[cat].find((i) => i.id === id);
}

// ------------------------------------------------------------------- colours

/** Where a chosen colour is kept: per item, or per doll for hair and eyes. */
export const paintKey = (cat: WearableId | 'hair' | 'eyes', id: string) => `${cat}:${id}`;

/** The colour the player painted this item, if any. */
export const paintOf = (o: Outfit, cat: WearableId): string | undefined => o.paints[paintKey(cat, o[cat])];

/** Paint one thing, or pass null to put its own colour back. */
function withPaint(o: Outfit, key: string, color: string | null): Outfit {
  const paints = { ...o.paints };
  if (color) paints[key] = color;
  else delete paints[key];
  return { ...o, paints };
}

export const paintItem = (o: Outfit, cat: WearableId, color: string | null) =>
  withPaint(o, paintKey(cat, o[cat]), color);

/** The doll, wearing whatever hair and eye colour the player gave her. */
export function dollOf(o: Outfit): Doll {
  const doll = DOLLS.find((d) => d.id === o.doll) ?? DOLLS[0];
  return {
    ...doll,
    hair: o.paints[paintKey('hair', doll.id)] ?? doll.hair,
    eye: o.paints[paintKey('eyes', doll.id)] ?? doll.eye,
  };
}

// ------------------------------------------------------------------ choosing

/** Swap in theme pieces in their own matching colours. */
function wear(current: Outfit, pieces: [WearableId, Item][]): Outfit {
  const next: Outfit = { ...current, shirt: 'none', pants: 'none', dress: 'none', paints: { ...current.paints } };
  for (const [cat, item] of pieces) {
    next[cat] = item.id;
    delete next.paints[paintKey(cat, item.id)];
  }
  return next;
}

/** The theme's piece in a category. A few themes have spares; the first leads. */
const themed = (cat: WearableId, theme: string) => ITEMS[cat].find((i) => i.theme === theme)!;

/** What the outfit becomes when an option is tapped. Also draws its button. */
export function applyItem(o: Outfit, cat: CategoryId, id: string): Outfit {
  switch (cat) {
    case 'doll':
      return { ...o, doll: id };
    case 'hair':
    case 'eyes':
      return withPaint(o, paintKey(cat, o.doll), id === NATURAL ? null : id);
    case 'costume':
      return wear(o, COSTUME_PARTS.map((part) => [part, themed(part, id)]));
  }
  const next: Outfit = { ...o, [cat]: id };
  // A dress replaces a shirt-and-pants outfit, and vice versa.
  if (id !== 'none') {
    if (cat === 'dress') next.shirt = next.pants = 'none';
    if (cat === 'shirt' || cat === 'pants') next.dress = 'none';
  }
  return next;
}

/** Which option in a category is ticked. */
export function selectedId(o: Outfit, cat: CategoryId): string | undefined {
  if (cat === 'hair' || cat === 'eyes') return o.paints[paintKey(cat, o.doll)] ?? NATURAL;
  if (cat === 'costume') {
    return THEMES.find((t) => COSTUME_PARTS.every((part) => findItem(part, o[part])?.theme === t.id))?.id;
  }
  return o[cat];
}

export const DEFAULT_OUTFIT: Outfit = {
  doll: 'lily',
  hat: 'crown-pinkP',
  shirt: 'none',
  pants: 'none',
  dress: 'gown-pinkP',
  accessory: 'wand-pinkP',
  makeup: 'face-pinkP',
  shoes: 'heels-pinkP',
  paints: {},
};

const oneOf = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)];

/**
 * Dresses the doll head-to-toe in a costume she isn't already wearing. She
 * stays the same doll, with the same hair and eyes.
 */
export function randomOutfit(current: Outfit): Outfit {
  const worn = findItem('hat', current.hat)?.theme;
  const theme = oneOf(THEMES.filter((t) => t.id !== worn)).id;
  const pick = (cat: WearableId): [WearableId, Item] => [cat, oneOf(ITEMS[cat].filter((i) => i.theme === theme))];

  // Half the time wear the costume's dress, half the time its top and bottom.
  const clothes: WearableId[] = Math.random() < 0.5 ? ['dress'] : ['shirt', 'pants'];
  return wear(current, [...clothes, 'hat', 'accessory', 'makeup', 'shoes'].map((c) => pick(c as WearableId)));
}

// -------------------------------------------------------------------- saving

const SAVE_KEY = 'dress-up-dolls:outfit';

export function saveOutfit(o: Outfit) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(o));
  } catch {
    // Private browsing or blocked storage: the game still plays, it just forgets.
  }
}

/** Last time's outfit. Anything unrecognised falls back to the default piece. */
export function loadOutfit(): Outfit {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY) ?? 'null');
    if (!saved || typeof saved !== 'object') return DEFAULT_OUTFIT;
    const next: Outfit = { ...DEFAULT_OUTFIT, paints: {} };
    if (DOLLS.some((d) => d.id === saved.doll)) next.doll = saved.doll;
    for (const cat of WEARABLES) if (findItem(cat, saved[cat])) next[cat] = saved[cat];
    for (const [key, color] of Object.entries(saved.paints ?? {})) {
      if (typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color)) next.paints[key] = color;
    }
    return next;
  } catch {
    return DEFAULT_OUTFIT;
  }
}
