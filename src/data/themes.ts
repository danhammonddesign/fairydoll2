import type { MotifKind } from '../art/motifs';
import { C } from '../art/palette';

/**
 * Costumes. Every category has one piece per theme, so a whole outfit can be
 * built from a single theme, or deliberately mixed up.
 */
export interface Theme {
  id: string;
  name: string;
  emoji: string;
}

/** The princesses share one silhouette and differ by palette and emblem. */
export interface Princess extends Theme {
  /** Fits on an option button: "Ice Gown", not "Ice Princess Gown". */
  short: string;
  color: string;
  /** Sleeves and hems. */
  pale: string;
  trim: string;
  emblem: MotifKind;
  /** Colour of the emblem on her clothes. */
  mark: string;
}

const CHARACTERS: Theme[] = [
  { id: 'witch', name: 'Witch', emoji: '🧙‍♀️' },
  { id: 'fairy', name: 'Fairy', emoji: '🧚' },
  { id: 'cat', name: 'Cat', emoji: '🐱' },
  { id: 'dog', name: 'Puppy', emoji: '🐶' },
  { id: 'gothic', name: 'Gothic', emoji: '🖤' },
  { id: 'mermaid', name: 'Mermaid', emoji: '🧜‍♀️' },
  { id: 'unicorn', name: 'Unicorn', emoji: '🦄' },
  { id: 'ballerina', name: 'Ballerina', emoji: '🩰' },
  { id: 'hero', name: 'Superhero', emoji: '🦸‍♀️' },
  { id: 'bunny', name: 'Bunny', emoji: '🐰' },
];

export const PRINCESSES: Princess[] = [
  {
    id: 'pinkP',
    name: 'Pink Princess',
    short: 'Pink',
    emoji: '👑',
    color: C.pink,
    pale: '#FBD3DB',
    trim: C.gold,
    emblem: 'heart',
    mark: C.cream,
  },
  {
    id: 'iceP',
    name: 'Ice Princess',
    short: 'Ice',
    emoji: '❄️',
    color: '#A9D3E6',
    pale: '#DDEFF7',
    trim: '#FFFFFF',
    emblem: 'snow',
    mark: '#FFFFFF',
  },
  {
    id: 'fireP',
    name: 'Fire Princess',
    short: 'Fire',
    emoji: '🔥',
    color: '#E9774B',
    pale: '#F2A65A',
    trim: C.gold,
    emblem: 'flame',
    mark: C.gold,
  },
  {
    id: 'rainbowP',
    name: 'Rainbow Princess',
    short: 'Rainbow',
    emoji: '🌈',
    color: '#F6B4C2',
    pale: C.cream,
    trim: C.gold,
    emblem: 'rainbow',
    mark: C.cream,
  },
  {
    id: 'midnightP',
    name: 'Midnight Princess',
    short: 'Midnight',
    emoji: '🌙',
    color: '#4B4775',
    pale: C.lav,
    trim: C.gold,
    emblem: 'moon',
    mark: '#F6E7B8',
  },
  {
    id: 'oceanP',
    name: 'Ocean Princess',
    short: 'Ocean',
    emoji: '🌊',
    color: '#4E97BE',
    pale: '#DDF0F4',
    trim: C.cream,
    emblem: 'wave',
    mark: '#DDF0F4',
  },
];

export const THEMES: Theme[] = [...CHARACTERS, ...PRINCESSES];

export function themeOf(id?: string): Theme | undefined {
  return THEMES.find((t) => t.id === id);
}
