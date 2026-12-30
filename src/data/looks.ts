import { PALETTE } from '../art/palette';
import type { Item } from '../types';

/** Picking this puts the doll's own colour back. */
export const NATURAL = 'natural';

const colors = (list: [name: string, color: string][]): Item[] =>
  list.map(([name, color]) => ({ id: color, name, color }));

export const HAIR_COLORS = colors([
  ['Bubblegum', '#F3A3BB'],
  ['Hot Pink', '#E5628A'],
  ['Lavender', '#C7A9DE'],
  ['Sky Blue', '#8CB8E2'],
  ['Teal', '#4E9AA8'],
  ['Mint', '#8CCDB6'],
  ['Cherry', '#C8453F'],
  ['Ginger', '#DD7545'],
  ['Golden', '#F0C05C'],
  ['Blonde', '#F1D49A'],
  ['Caramel', '#AD7750'],
  ['Brown', '#6E4A3A'],
  ['Black', '#3A2F31'],
  ['Snow', '#EDE6EA'],
]);

export const EYE_COLORS = [
  { id: NATURAL, name: 'Her Own', color: '' },
  ...colors([
    ['Blue', '#4595CC'],
    ['Ice', '#7CC4E6'],
    ['Green', '#58B27A'],
    ['Forest', '#3A8657'],
    ['Teal', '#3AA59C'],
    ['Violet', '#9068CE'],
    ['Pink', '#EC7A9C'],
    ['Ruby', '#D3403A'],
    ['Amber', '#E8962E'],
    ['Gold', '#EBC03F'],
    ['Hazel', '#B08440'],
    ['Brown', '#94592F'],
    ['Dark Brown', '#63402C'],
    ['Silver', '#9AA6B8'],
  ]),
];

/** Skin for any doll: every colour of the rainbow, then the everyday ones. */
export const SKIN_COLORS = [
  { name: 'Bubblegum', color: '#F7A1C4' },
  { name: 'Hot Pink', color: '#EE5C9A' },
  { name: 'Red', color: '#E0504F' },
  { name: 'Coral', color: '#F58A72' },
  { name: 'Orange', color: '#F59A45' },
  { name: 'Yellow', color: '#F9D65C' },
  { name: 'Lemon', color: '#FBEE9C' },
  { name: 'Lime', color: '#BFDD62' },
  { name: 'Green', color: '#7CC36A' },
  { name: 'Forest', color: '#4F8F5F' },
  { name: 'Mint', color: '#A9E2C6' },
  { name: 'Teal', color: '#4DB6AC' },
  { name: 'Aqua', color: '#8FDDE6' },
  { name: 'Sky', color: '#86C5F0' },
  { name: 'Blue', color: '#4F8FDB' },
  { name: 'Midnight', color: '#3A3F70' },
  { name: 'Periwinkle', color: '#A3AEF0' },
  { name: 'Lavender', color: '#CDB4EE' },
  { name: 'Purple', color: '#9A6BD0' },
  { name: 'Grape', color: '#6E4A9C' },
  { name: 'Magenta', color: '#D05FC0' },
  { name: 'White', color: '#FDF8F5' },
  { name: 'Silver', color: '#C3C8D2' },
  { name: 'Grey', color: '#8E929E' },
  { name: 'Black', color: '#463F43' },
  { name: 'Porcelain', color: '#FFE3D6' },
  { name: 'Peach', color: '#FBCBA2' },
  { name: 'Honey', color: '#F1B78F' },
  { name: 'Caramel', color: '#E2A878' },
  { name: 'Toffee', color: '#CC8A60' },
  { name: 'Chestnut', color: '#A9694B' },
  { name: 'Cocoa', color: '#8A5139' },
  { name: 'Espresso', color: '#5E3A2A' },
];

/**
 * The colours these replaced, in the same order. Looks saved before the game was
 * redrawn are put back on in the new version of the same colour.
 */
const RETIRED: [Item[], string][] = [
  [
    HAIR_COLORS,
    '#FF9FC4 #FF5C8A #C79BFF #7FB6F5 #4FC7C0 #7FE0C0 #D63A45 #E8683C #FFD86B #F2E0B0 #A9683C #5A3A2A #2E242B #F5F0F5',
  ],
  [
    EYE_COLORS.slice(1),
    '#4FA8E8 #8FDCFF #5FC98F #3A8F5C #3FA7A0 #9B6BE8 #FF7FA8 #D2453F #E0A63C #F0D050 #A98442 #7A4A2E #4A2E20 #9AA4B8',
  ],
];
const RETIRED_PAINT =
  '#FF8FB1 #FF5C8A #FF9E6D #FFD166 #B8E986 #5FD3A6 #6EC6FF #7C8CF8 #B98CFF #F27CD0 #FFFFFF #6B5B73'.split(' ');

/** Today's version of a saved colour. `key` is the outfit's paint key. */
export function renewColor(key: string, color: string): string {
  if (key.startsWith('skin:')) return color;
  const c = color.toUpperCase();
  if (key.startsWith('hair:') || key.startsWith('eyes:')) {
    const [list, old] = RETIRED[key.startsWith('hair:') ? 0 : 1];
    return list[old.split(' ').indexOf(c)]?.color ?? color;
  }
  return PALETTE[RETIRED_PAINT.indexOf(c)] ?? color;
}
