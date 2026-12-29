import type { Item } from '../types';

/** Picking this puts the doll's own colour back. */
export const NATURAL = 'natural';

const colors = (list: [name: string, color: string][]): Item[] => [
  { id: NATURAL, name: 'Her Own', color: '' },
  ...list.map(([name, color]) => ({ id: color, name, color })),
];

export const HAIR_COLORS = colors([
  ['Bubblegum', '#FF9FC4'],
  ['Hot Pink', '#FF5C8A'],
  ['Lavender', '#C79BFF'],
  ['Sky Blue', '#7FB6F5'],
  ['Teal', '#4FC7C0'],
  ['Mint', '#7FE0C0'],
  ['Cherry', '#D63A45'],
  ['Ginger', '#E8683C'],
  ['Golden', '#FFD86B'],
  ['Blonde', '#F2E0B0'],
  ['Caramel', '#A9683C'],
  ['Brown', '#5A3A2A'],
  ['Black', '#2E242B'],
  ['Snow', '#F5F0F5'],
]);

export const EYE_COLORS = colors([
  ['Blue', '#4FA8E8'],
  ['Ice', '#8FDCFF'],
  ['Green', '#5FC98F'],
  ['Forest', '#3A8F5C'],
  ['Teal', '#3FA7A0'],
  ['Violet', '#9B6BE8'],
  ['Pink', '#FF7FA8'],
  ['Ruby', '#D2453F'],
  ['Amber', '#E0A63C'],
  ['Gold', '#F0D050'],
  ['Hazel', '#A98442'],
  ['Brown', '#7A4A2E'],
  ['Dark Brown', '#4A2E20'],
  ['Silver', '#9AA4B8'],
]);
