import { memo } from 'react';
import { BACK, BODY, bareleg, closeUp } from '../art/body';
import { eyes } from '../art/eyes';
import { HAIR_STYLES, locks, type HairStyle } from '../art/hair';
import { at, circ, L } from '../art/ink';
import { C, INK } from '../art/palette';
import type { Category, DollLook } from '../data';
import type { Item } from '../types';
import { Art } from './Art';

/** For "No Hat" and friends. */
const NOTHING = L(circ(50, 50, 30) + ' M 29 71 L 71 29', INK, 15) + L(circ(50, 50, 30) + ' M 29 71 L 71 29', C.pink, 7);
const NOTHING_FRAME = '-14 -14 128 128';

/** Her hair, as a wig. */
function wig({ hairStyle, hair, naturalHair }: DollLook): string {
  const style: HairStyle = HAIR_STYLES[hairStyle];
  return (
    style.back(hair, undefined, naturalHair) +
    style.front(hair, '', naturalHair) +
    (style.locks ? locks(hair) : '') +
    (style.top?.(hair) ?? '')
  );
}

/** A pair, one a step behind the other. */
const pairOf = (shoe: string) => at(74, -30, 1, shoe) + shoe;

/** One thing from the wardrobe on its own, with nobody wearing it. */
function pieceOf(cat: Category['id'], item: Item, color: string, doll: DollLook): string {
  const ctx = { color, skin: '' };
  switch (cat) {
    case 'hair':
      return wig(doll);
    case 'eyes':
      return eyes(doll.eye, doll.eyeStyle, 12);
    case 'makeup':
      return closeUp(doll.skin, item.face?.(color), item.eyes && eyes(item.eyes.color, item.eyes.style));
    case 'shoes':
      return pairOf(item.draw?.(ctx) ?? bareleg(doll.skin));
    case 'accessory':
      if (item.alone) return item.alone(ctx);
      return BACK(item.back?.(ctx) ?? '') + BODY((item.draw?.(ctx) ?? '') + (item.front?.(ctx) ?? ''));
    case 'hat':
      return (item.back?.(ctx) ?? '') + (item.draw?.(ctx) ?? '');
    default:
      return item.draw?.(ctx) ?? '';
  }
}

interface Props {
  category: Category;
  item: Item;
  color: string;
  doll: DollLook;
  className?: string;
}

/** The picture on a menu button: just the thing itself, as big as it will go. */
export const ItemSvg = memo(function ItemSvg({ category, item, color, doll, className }: Props) {
  const piece = pieceOf(category.id, item, color, doll);
  const frame = category.id === 'hair' ? HAIR_STYLES[doll.hairStyle].frame : (item.frame ?? category.frame);
  return (
    <svg
      viewBox={piece ? frame : NOTHING_FRAME}
      preserveAspectRatio={category.id === 'makeup' ? 'xMidYMid slice' : 'xMidYMid meet'}
      className={className}
      aria-hidden
    >
      <g strokeLinejoin="round" strokeLinecap="round">
        <Art svg={piece || NOTHING} />
      </g>
    </svg>
  );
});
