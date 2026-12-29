import { PICTURE, STAGE } from '../art/body';
import type { CategoryId, Doll, Item, Outfit, WearableId } from '../types';
import { DOLLS } from './dolls';
import { HATS } from './hats';
import { SHIRTS } from './shirts';
import { PANTS } from './pants';
import { DRESSES } from './dresses';
import { ACCESSORIES } from './accessories';
import { MAKEUP } from './makeup';
import { SHOES } from './shoes';
import { EYE_COLORS, HAIR_COLORS, NATURAL, renewColor } from './looks';
import { SCENES } from './scenes';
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
const SCENE_ITEMS: Item[] = SCENES.map((s) => ({ id: s.id, name: s.name, color: '' }));
const COSTUME_ITEMS: Item[] = THEMES.map((t) => ({ id: t.id, name: t.name, theme: t.id, color: '' }));

export const CATEGORIES: Category[] = [
  { id: 'doll', label: 'Doll', emoji: '👧', items: DOLL_ITEMS, thumb: '10 20 580 650' },
  { id: 'hair', label: 'Hair', emoji: '💇‍♀️', items: HAIR_COLORS, thumb: '10 30 580 560' },
  { id: 'eyes', label: 'Eyes', emoji: '👀', items: EYE_COLORS, thumb: '140 262 320 200' },
  { id: 'costume', label: 'Costumes', emoji: '👸', items: COSTUME_ITEMS, thumb: STAGE },
  // The closet's items are the player's own looks, so the app fills them in.
  { id: 'closet', label: 'Closet', emoji: '💖', items: [], thumb: PICTURE },
  { id: 'scene', label: 'Places', emoji: '🏰', items: SCENE_ITEMS, thumb: PICTURE },
  { id: 'hat', label: 'Hats', emoji: '👑', items: HATS, thumb: '30 0 540 440' },
  { id: 'dress', label: 'Dresses', emoji: '👗', items: DRESSES, thumb: '172 432 256 222' },
  { id: 'shirt', label: 'Shirts', emoji: '👚', items: SHIRTS, thumb: '185 432 230 145' },
  { id: 'pants', label: 'Pants', emoji: '👖', items: PANTS, thumb: '170 465 260 190' },
  { id: 'shoes', label: 'Shoes', emoji: '👟', items: SHOES, thumb: '140 525 320 130' },
  { id: 'accessory', label: 'Extras', emoji: '🧚', items: ACCESSORIES, thumb: '40 310 520 345' },
  { id: 'makeup', label: 'Makeup', emoji: '💄', items: MAKEUP, thumb: '130 268 340 190' },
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
export function dollOf(o: Outfit): Doll & { naturalHair: string } {
  const doll = DOLLS.find((d) => d.id === o.doll) ?? DOLLS[0];
  return {
    ...doll,
    naturalHair: doll.hair,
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
    case 'scene':
      return { ...o, scene: id };
    case 'hair':
    case 'eyes':
      return withPaint(o, paintKey(cat, o.doll), id === NATURAL ? null : id);
    case 'costume':
      return wear(
        o,
        COSTUME_PARTS.map((part) => [part, themed(part, id)]),
      );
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
export function selectedId(o: Outfit, cat: Exclude<CategoryId, 'closet'>): string | undefined {
  if (cat === 'hair' || cat === 'eyes') return o.paints[paintKey(cat, o.doll)] ?? NATURAL;
  if (cat === 'costume') {
    return THEMES.find((t) => COSTUME_PARTS.every((part) => findItem(part, o[part])?.theme === t.id))?.id;
  }
  return o[cat];
}

export const DEFAULT_OUTFIT: Outfit = {
  doll: 'lily',
  scene: 'plain',
  hat: 'crown-pinkP',
  shirt: 'none',
  pants: 'none',
  dress: 'gown-pinkP',
  accessory: 'wand-pinkP',
  makeup: 'face-pinkP',
  shoes: 'heels-pinkP',
  paints: {},
};

const oneOf = <T>(list: T[]): T => list[Math.floor(Math.random() * list.length)];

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
  return wear(
    current,
    [...clothes, 'hat', 'accessory', 'makeup', 'shoes'].map((c) => pick(c as WearableId)),
  );
}

// -------------------------------------------------------------------- closet

/** How many looks the closet holds. */
export const CLOSET_SIZE = 30;

/** Just this look: colours of things she isn't wearing are left out. */
export function lookFrom(o: Outfit): Outfit {
  const paints: Outfit['paints'] = {};
  const keys = [
    paintKey('hair', o.doll),
    paintKey('eyes', o.doll),
    ...WEARABLES.filter((cat) => o[cat] !== 'none').map((cat) => paintKey(cat, o[cat])),
  ];
  for (const key of keys) if (o.paints[key]) paints[key] = o.paints[key];
  const look: Outfit = { ...DEFAULT_OUTFIT, doll: o.doll, scene: o.scene, paints };
  for (const cat of WEARABLES) look[cat] = o[cat];
  return look;
}

export const sameLook = (a: Outfit, b: Outfit) => JSON.stringify(lookFrom(a)) === JSON.stringify(lookFrom(b));

/** Put a saved look back on, exactly as it was, keeping other painted colours. */
export function wearLook(current: Outfit, look: Outfit): Outfit {
  const paints = { ...current.paints };
  for (const key of ['hair', 'eyes'] as const) delete paints[paintKey(key, look.doll)];
  for (const cat of WEARABLES) delete paints[paintKey(cat, look[cat])];
  return { ...look, paints: { ...paints, ...look.paints } };
}

// -------------------------------------------------------------------- saving

const SAVE_KEY = 'dress-up-dolls:outfit';
const CLOSET_KEY = 'dress-up-dolls:closet';

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing or blocked storage: the game still plays, it just forgets.
  }
}

function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
}

/** Anything unrecognised in a saved outfit falls back to the default piece. */
function mend(saved: unknown): Outfit {
  if (!saved || typeof saved !== 'object') return DEFAULT_OUTFIT;
  const from = saved as Partial<Outfit>;
  const next: Outfit = { ...DEFAULT_OUTFIT, paints: {} };
  if (DOLLS.some((d) => d.id === from.doll)) next.doll = from.doll!;
  if (SCENES.some((s) => s.id === from.scene)) next.scene = from.scene!;
  for (const cat of WEARABLES) if (findItem(cat, from[cat] ?? '')) next[cat] = from[cat]!;
  for (const [key, color] of Object.entries(from.paints ?? {})) {
    if (typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color)) next.paints[key] = renewColor(key, color);
  }
  return next;
}

export const saveOutfit = (o: Outfit) => write(SAVE_KEY, o);
export const loadOutfit = (): Outfit => mend(read(SAVE_KEY));

export const saveCloset = (looks: Outfit[]) => write(CLOSET_KEY, looks);
export function loadCloset(): Outfit[] {
  const looks = read(CLOSET_KEY);
  return Array.isArray(looks) ? looks.slice(0, CLOSET_SIZE).map(mend) : [];
}
