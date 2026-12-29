// Paper grain: fine dark specks over the whole picture, like print on card.
// Drawn once as a tile and laid still on top, so it costs nothing while she moves.

const TILE = 260;

const filter =
  '<filter id="grain" x="0" y="0" width="100%" height="100%">' +
  '<feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="7" stitchTiles="stitch"/>' +
  '<feColorMatrix values="0 0 0 0 .3 0 0 0 0 .2 0 0 0 0 .15 0 0 0 .9 -.42"/></filter>';

const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE}" height="${TILE}">${filter}<rect width="100%" height="100%" filter="url(#grain)" opacity=".22"/></svg>`;

export const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(tile)}")`;

/** The same grain, for laying over a saved picture. */
export const grainOver = (x: number, y: number, w: number, h: number) =>
  `${filter}<rect x="${x}" y="${y}" width="${w}" height="${h}" filter="url(#grain)" opacity=".22"/>`;
