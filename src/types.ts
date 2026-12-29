import type { ReactNode } from 'react';

/** Things the doll puts on. */
export type WearableId = 'hat' | 'shirt' | 'pants' | 'dress' | 'accessory' | 'makeup' | 'shoes';

/** Every tab in the tray. */
export type CategoryId = WearableId | 'doll' | 'hair' | 'eyes' | 'costume' | 'closet' | 'scene';

/** Everything a drawing function is allowed to know about the doll. */
export interface DrawCtx {
  /** The colour the player picked for this item. */
  color: string;
  skin: string;
  hair: string;
  eye: string;
}

export interface Item {
  id: string;
  name: string;
  /** Costume this piece belongs to; see data/themes.ts. */
  theme?: string;
  /** Default colour, used until the player repaints it. */
  color: string;
  /** Drawn in front of the body. */
  draw?: (ctx: DrawCtx) => ReactNode;
  /** Drawn behind the body (wings, tails, backpacks). */
  back?: (ctx: DrawCtx) => ReactNode;
}

export interface Doll {
  id: string;
  name: string;
  skin: string;
  hair: string;
  hairStyle: string;
  eye: string;
  eyeStyle: 'round' | 'sparkle' | 'cat';
}

export interface Outfit extends Record<WearableId, string> {
  doll: string;
  /** Where she's standing; see data/scenes.tsx. */
  scene: string;
  /**
   * Colours the player chose, keyed by `paintKey`. Anything missing keeps its
   * own colour, so a repainted hat is still repainted after trying another on,
   * and each doll keeps her own hair and eye colour.
   */
  paints: Record<string, string>;
}
