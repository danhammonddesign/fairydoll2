// Every colour in the game, and the few sums done on them. Keeping these in one
// place is what makes the whole wardrobe look like it was drawn by the same hand.

/** Outlines. */
export const INK = '#2E2624';

/** The everyday colours that trims, badges and scenery are picked from. */
export const C = {
  cream: '#FFF6EA',
  coral: '#E8705A',
  pink: '#F09BAE',
  sage: '#9DB58A',
  teal: '#8DB5AE',
  lav: '#CDB1DF',
  gold: '#F2B53F',
  black: '#3B3233',
  blue: '#5E9DB8',
  red: '#DC5548',
};

export const RAINBOW = ['#EF8E8A', '#F5C369', '#A5CB9B', '#8DBFDF', '#BFA2DF'];

/** Colours kids can repaint the selected item with. */
export const PALETTE = [
  '#F09BB4',
  '#E0566E',
  '#E9774B',
  '#F2B53F',
  '#9CC46E',
  '#58ABA2',
  '#6FB4DC',
  '#4B4A80',
  '#8E6CB8',
  '#D889BD',
  '#FFF6EE',
  '#4A4042',
];

/** Blend a hex colour towards warm white (amount > 0) or dark plum (amount < 0). */
function mix(color: string, amount: number): string {
  const to = amount < 0 ? [46, 24, 40] : [255, 250, 240];
  const a = Math.abs(amount);
  return (
    '#' +
    to
      .map((t, i) => {
        const v = parseInt(color.slice(1 + i * 2, 3 + i * 2), 16);
        return Math.round(v + (t - v) * a)
          .toString(16)
          .padStart(2, '0');
      })
      .join('')
  );
}

export const dk = (color: string, amount = 0.2) => mix(color, -amount);
export const lt = (color: string, amount = 0.3) => mix(color, amount);

export function isDark(color: string): boolean {
  const n = parseInt(color.slice(1), 16);
  return (n >> 16) + ((n >> 8) & 255) + (n & 255) < 270;
}

/** Lines drawn on something: darker than it, or lighter if it is already dark. */
export const lineOn = (color: string, amount = 0.45) => (isDark(color) ? lt(color, 0.28) : dk(color, amount));

/** The other colour of a two-tone thing: black, or pink if it is dark already. */
export const against = (color: string) => (isDark(color) ? '#F27FB2' : C.black);

/** Rainbow stripes, until the player picks a colour: then shades of that one. */
export const bandsFor = (color: string, own: string) =>
  color === own ? RAINBOW : [lt(color, 0.5), lt(color, 0.25), color, dk(color, 0.15), dk(color, 0.3)];
