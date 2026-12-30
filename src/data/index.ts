import { PICTURE, STAGE } from '../art/body';
import type { CategoryId, Doll, HairStyleId, Item, Outfit, WearableId } from '../types';
import { DOLLS } from './dolls';
import { HATS } from './hats';
import { SHIRTS } from './shirts';
import { PANTS } from './pants';
import { DRESSES } from './dresses';
import { ACCESSORIES } from './accessories';
import { MAKEUP } from './makeup';
import { SHOES } from './shoes';
import { HAIR_STYLES } from '../art/hair';
import { EYE_STYLES, type EyeStyleId } from '../art/eyes';
import { EYE_COLORS, HAIR_COLORS, SKIN_COLORS, renewColor } from './looks';
import { SCENES } from './scenes';
import { THEMES } from './themes';

export {
  EYE_COLORS,
  HAIR_COLORS,
  SKIN_COLORS,
  DOLLS,
  HATS,
  SHIRTS,
  PANTS,
  DRESSES,
  ACCESSORIES,
  MAKEUP,
  SHOES,
  THEMES,
};
export { themeOf } from './themes';

export interface Category {
  id: CategoryId;
  label: string;
  items: Item[];
  /** The part of the stage its menu buttons show; see components/ItemSvg.tsx. */
  frame: string;
}

/** Dolls and costumes aren't single garments, so they get stand-in item lists. */
const DOLL_ITEMS: Item[] = DOLLS.map((d) => ({ id: d.id, name: d.name, color: d.hair }));
const HAIR_ITEMS: Item[] = Object.entries(HAIR_STYLES).map(([id, { name }]) => ({ id, name, color: '' }));
const EYE_ITEMS: Item[] = Object.entries(EYE_STYLES).map(([id, { name }]) => ({ id, name, color: '' }));
const SCENE_ITEMS: Item[] = SCENES.map((s) => ({ id: s.id, name: s.name, color: '' }));
const COSTUME_ITEMS: Item[] = THEMES.map((t) => ({ id: t.id, name: t.name, theme: t.id, color: '' }));

export const CATEGORIES: Category[] = [
  { id: 'doll', label: 'Doll', items: DOLL_ITEMS, frame: '10 20 580 650' },
  { id: 'hair', label: 'Hair', items: HAIR_ITEMS, frame: '70 20 460 500' },
  { id: 'eyes', label: 'Eyes', items: EYE_ITEMS, frame: '168 234 264 112' },
  { id: 'costume', label: 'Costumes', items: COSTUME_ITEMS, frame: STAGE },
  { id: 'scene', label: 'Places', items: SCENE_ITEMS, frame: PICTURE },
  { id: 'hat', label: 'Hats', items: HATS, frame: '80 -20 440 390' },
  { id: 'dress', label: 'Dresses', items: DRESSES, frame: '128 363 344 236' },
  { id: 'shirt', label: 'Shirts', items: SHIRTS, frame: '153 366 294 145' },
  { id: 'pants', label: 'Pants', items: PANTS, frame: '146 437 308 174' },
  { id: 'shoes', label: 'Shoes', items: SHOES, frame: '101 455 280 193' },
  { id: 'accessory', label: 'Extras', items: ACCESSORIES, frame: '40 310 520 345' },
  { id: 'makeup', label: 'Makeup', items: MAKEUP, frame: '160 222 156 138' },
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

/** The parts of the doll herself that can be coloured. */
export type DollPart = 'skin' | 'hair' | 'eyes';

/** Where a chosen colour is kept: per item, or per doll for skin, hair and eyes. */
export const paintKey = (cat: WearableId | DollPart, id: string) => `${cat}:${id}`;

/** The eyes that come with the makeup she has on, and the hair that comes with her hat, if any. */
const madeUpEyes = (o: Outfit) => findItem('makeup', o.makeup)?.eyes;
const wigOf = (o: Outfit) => findItem('hat', o.hat)?.hair;

/**
 * Who a chosen look belongs to. Eyes picked over makeup that brings its own are
 * kept apart, so that her usual ones are still there when it comes off. The same
 * goes for hair that comes with a hat.
 */
function owner(o: Outfit, part: DollPart): string {
  if (part === 'eyes' && madeUpEyes(o)) return `${o.doll}+${o.makeup}`;
  if (part === 'hair' && wigOf(o)) return `${o.doll}+${o.hat}`;
  return o.doll;
}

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

/** Colour the doll's skin, hair or eyes, or pass null for her own. */
export const paintDoll = (o: Outfit, part: DollPart, color: string | null) =>
  withPaint(o, paintKey(part, owner(o, part)), color);

/** The skin, hair or eye colour the player gave her, if any. */
export const dollPaintOf = (o: Outfit, part: DollPart): string | undefined => o.paints[paintKey(part, owner(o, part))];

const PLAIN_EYES: EyeStyleId = 'gradient';

const ownEyes = (id: string): EyeStyleId => DOLLS.find((d) => d.id === id)?.eyeStyle ?? PLAIN_EYES;

/** Give this doll a kind of eyes. Her own are simply left out. */
function withEyes(o: Outfit, style: EyeStyleId): Outfit {
  const eyeStyles = { ...o.eyeStyles };
  const key = owner(o, 'eyes');
  if (style === (madeUpEyes(o)?.style ?? ownEyes(o.doll))) delete eyeStyles[key];
  else eyeStyles[key] = style;
  return { ...o, eyeStyles };
}

/** Give this doll a hairstyle. Her own is simply left out. */
function withHairdo(o: Outfit, style: HairStyleId): Outfit {
  const hairdos = { ...o.hairdos };
  const key = owner(o, 'hair');
  if (style === (wigOf(o)?.style ?? DOLLS.find((d) => d.id === o.doll)?.hairStyle)) delete hairdos[key];
  else hairdos[key] = style;
  return { ...o, hairdos };
}

/** The doll, with her own colours kept for the first dot in each colour row. */
export type DollLook = Doll & { naturalSkin: string; naturalHair: string; naturalEye: string; eyeStyle: EyeStyleId };

/** The doll, in whatever skin, hair and eye colour the player gave her. */
export function dollOf(o: Outfit): DollLook {
  const doll = DOLLS.find((d) => d.id === o.doll) ?? DOLLS[0];
  const madeUp = madeUpEyes(o);
  const wig = wigOf(o);
  const naturalHair = wig?.color ?? doll.hair;
  const naturalEye = madeUp?.color ?? doll.eye;
  return {
    ...doll,
    naturalHair,
    naturalSkin: doll.skin,
    naturalEye,
    eyeStyle: o.eyeStyles[owner(o, 'eyes')] ?? madeUp?.style ?? ownEyes(doll.id),
    skin: o.paints[paintKey('skin', doll.id)] ?? doll.skin,
    hairStyle: o.hairdos[owner(o, 'hair')] ?? wig?.style ?? doll.hairStyle,
    hair: o.paints[paintKey('hair', owner(o, 'hair'))] ?? naturalHair,
    eye: o.paints[paintKey('eyes', owner(o, 'eyes'))] ?? naturalEye,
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
      return withHairdo(o, id as HairStyleId);
    case 'eyes':
      return withEyes(o, id as EyeStyleId);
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
export function selectedId(o: Outfit, cat: CategoryId): string | undefined {
  if (cat === 'hair') return dollOf(o).hairStyle;
  if (cat === 'eyes') return dollOf(o).eyeStyle;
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
  hairdos: {},
  eyeStyles: {},
};

/** The same doll in the same place, with nothing on. */
export function takeAllOff(o: Outfit): Outfit {
  const next = { ...o };
  for (const cat of WEARABLES) next[cat] = 'none';
  return next;
}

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
    paintKey('skin', o.doll),
    paintKey('hair', owner(o, 'hair')),
    paintKey('eyes', owner(o, 'eyes')),
    ...WEARABLES.filter((cat) => o[cat] !== 'none').map((cat) => paintKey(cat, o[cat])),
  ];
  for (const key of keys) if (o.paints[key]) paints[key] = o.paints[key];
  const look: Outfit = { ...DEFAULT_OUTFIT, doll: o.doll, scene: o.scene, paints, hairdos: {}, eyeStyles: {} };
  const hair = owner(o, 'hair');
  if (o.hairdos[hair]) look.hairdos[hair] = o.hairdos[hair];
  const eyes = owner(o, 'eyes');
  if (o.eyeStyles[eyes]) look.eyeStyles[eyes] = o.eyeStyles[eyes];
  for (const cat of WEARABLES) look[cat] = o[cat];
  return look;
}

export const sameLook = (a: Outfit, b: Outfit) => JSON.stringify(lookFrom(a)) === JSON.stringify(lookFrom(b));

/** Put a saved look back on, exactly as it was, keeping other painted colours. */
export function wearLook(current: Outfit, look: Outfit): Outfit {
  const paints = { ...current.paints };
  for (const part of ['skin', 'hair', 'eyes'] as const) delete paints[paintKey(part, owner(look, part))];
  for (const cat of WEARABLES) delete paints[paintKey(cat, look[cat])];
  const hairdos = { ...current.hairdos };
  delete hairdos[owner(look, 'hair')];
  const eyeStyles = { ...current.eyeStyles };
  delete eyeStyles[owner(look, 'eyes')];
  return {
    ...look,
    paints: { ...paints, ...look.paints },
    hairdos: { ...hairdos, ...look.hairdos },
    eyeStyles: { ...eyeStyles, ...look.eyeStyles },
  };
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
  const next: Outfit = { ...DEFAULT_OUTFIT, paints: {}, hairdos: {}, eyeStyles: {} };
  if (DOLLS.some((d) => d.id === from.doll)) next.doll = from.doll!;
  if (SCENES.some((s) => s.id === from.scene)) next.scene = from.scene!;
  for (const cat of WEARABLES) if (findItem(cat, from[cat] ?? '')) next[cat] = from[cat]!;
  for (const [key, color] of Object.entries(from.paints ?? {})) {
    if (typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color)) next.paints[key] = renewColor(key, color);
  }
  for (const [doll, style] of Object.entries(from.hairdos ?? {})) {
    if (Object.hasOwn(HAIR_STYLES, style)) next.hairdos[doll] = style;
  }
  for (const [doll, style] of Object.entries(from.eyeStyles ?? {})) {
    if (Object.hasOwn(EYE_STYLES, style)) next.eyeStyles[doll] = style;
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
