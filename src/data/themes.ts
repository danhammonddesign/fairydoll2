import type { MotifKind } from '../art/motifs';
import { C } from '../art/palette';

/**
 * Costumes. Every category has one piece per theme, so a whole outfit can be
 * built from a single theme, or deliberately mixed up.
 */
export interface Theme {
  id: string;
  name: string;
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
  { id: 'witch', name: 'Witch' },
  { id: 'fairy', name: 'Fairy' },
  { id: 'cat', name: 'Cat' },
  { id: 'dog', name: 'Puppy' },
  { id: 'gothic', name: 'Gothic' },
  { id: 'mermaid', name: 'Mermaid' },
  { id: 'unicorn', name: 'Unicorn' },
  { id: 'ballerina', name: 'Ballerina' },
  { id: 'hero', name: 'Superhero' },
  { id: 'bunny', name: 'Bunny' },
  { id: 'pharaoh', name: 'Pharaoh' },
  { id: 'anubis', name: 'Anubis' },
  { id: 'astro', name: 'Astronaut' },
  { id: 'skater', name: 'Skater Girl' },
  { id: 'snow', name: 'Snowboarder' },
  { id: 'gothgirl', name: 'Gothic Girl' },
  { id: 'zombie', name: 'Zombie' },
  { id: 'skeleton', name: 'Skeleton' },
  { id: 'vampire', name: 'Vampire' },
  { id: 'dracula', name: 'Dracula' },
  { id: 'werewolf', name: 'Werewolf' },
  { id: 'sugar', name: 'Sugar Skull' },
  { id: 'clown', name: 'Goth Clown' },
  { id: 'dragon', name: 'Chinese Dragon' },
  { id: 'ivy', name: 'Ivy Monster' },
  { id: 'bride', name: 'Franken Bride' },
  { id: 'kimono', name: 'Kimono' },
  { id: 'nutcracker', name: 'Nutcracker' },
  { id: 'lizard', name: 'Lizard' },
  { id: 'leopard', name: 'Snow Leopard' },
  { id: 'tree', name: 'Christmas Tree' },
  { id: 'claus', name: 'Mrs. Claus' },
];

export const PRINCESSES: Princess[] = [
  {
    id: 'pinkP',
    name: 'Pink Princess',
    short: 'Pink',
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
