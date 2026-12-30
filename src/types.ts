import type { FaceLook, Legwear } from './art/body';
import type { EyeStyleId } from './art/eyes';
import type { HandSpot } from './art/garments';
import type { HAIR_STYLES, HatFit } from './art/hair';

/** Things the doll puts on. */
export type WearableId = 'hat' | 'shirt' | 'pants' | 'dress' | 'accessory' | 'makeup' | 'shoes';

/** Every tab in the tray. */
export type CategoryId = WearableId | 'doll' | 'hair' | 'eyes' | 'costume' | 'scene';

/** Everything a drawing function is allowed to know about the doll. */
export interface DrawCtx {
  /** The colour the player picked for this item. */
  color: string;
  /** Empty when nobody is wearing it, as on the menu buttons. */
  skin: string;
  /** Whether she has shoes on, for pants to bunch up on. */
  shoes?: boolean;
  /** Where her sleeve leaves her hand. */
  hand?: HandSpot;
}

/** Drawings are strings of SVG; see art/ink.ts. */
type Draw = (ctx: DrawCtx) => string;

export interface Item {
  id: string;
  name: string;
  /** Costume this piece belongs to; see data/themes.ts. */
  theme?: string;
  /** Its menu button's picture, when the pieces need moving closer together. */
  alone?: Draw;
  /** The part of the drawing its menu button shows, if not the category's. */
  frame?: string;
  /** Default colour, used until the player repaints it. */
  color: string;
  /** Drawn on the part of her it is worn on. */
  draw?: Draw;
  /** Drawn behind her (wings, tails, capes, veils). */
  back?: Draw;
  /** Drawn in front of everything (wands, bags). */
  front?: Draw;
  /** Clothes: whether they stop above her shoes, bunch up on them, or have leggings under them. Otherwise they hang over them. */
  hem?: 'short' | 'slouch' | 'leggings';
  /** Clothes: what is on her legs under them. */
  legs?: (color: string) => Legwear;
  /** Clothes with sleeves: where her hands end up. */
  hand?: HandSpot;
  /** Hats: earrings and hair pins that come with it. */
  pins?: string;
  /** Hats: how her hair makes room. */
  fit?: HatFit;
  /** Makeup: the eyes that go with it, unless the player picks others. */
  eyes?: { style: EyeStyleId; color: string };
  /** Hats: the hair that goes with it, in the same way. */
  hair?: { style: HairStyleId; color: string };
  /** Makeup: what it does to her face. */
  face?: (color: string) => FaceLook;
}

export type HairStyleId = keyof typeof HAIR_STYLES;

export interface Doll {
  id: string;
  name: string;
  skin: string;
  hair: string;
  hairStyle: HairStyleId;
  eye: string;
  /** Her own kind of eyes, if not the plain ones. */
  eyeStyle?: EyeStyleId;
  freckles?: boolean;
  /** Stitches, fangs and so on. Makeup goes over it. */
  look?: FaceLook;
}

export interface Outfit extends Record<WearableId, string> {
  doll: string;
  /** Where she's standing; see data/scenes.ts. */
  scene: string;
  /**
   * Colours the player chose, keyed by `paintKey`. Anything missing keeps its
   * own colour, so a repainted hat is still repainted after trying another on,
   * and each doll keeps her own hair and eye colour.
   */
  paints: Record<string, string>;
  /** Hairstyles the player chose, by doll. Anyone missing has her own. */
  hairdos: Record<string, HairStyleId>;
  /** Eye styles the player chose, by doll. Anyone missing has her own. */
  eyeStyles: Record<string, EyeStyleId>;
}
