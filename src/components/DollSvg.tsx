import { forwardRef, memo, useMemo } from 'react';
import {
  BACK,
  BODY,
  FEET,
  HEAD,
  SHADOW,
  STAGE,
  arms,
  bareleg,
  chest,
  ears,
  face,
  legs,
  neck,
  shorts,
  vest,
} from '../art/body';
import { both } from '../art/ink';
import { HAIR_STYLES, locks, type HairStyle } from '../art/hair';
import { dollOf, findItem, paintOf } from '../data';
import type { Item, Outfit, WearableId } from '../types';
import { Art } from './Art';

interface Props {
  outfit: Outfit;
  viewBox?: string;
  className?: string;
}

/** The whole doll as a stack of drawings, back to front. */
function layers(outfit: Outfit): string[] {
  const doll = dollOf(outfit);
  const { skin, hair, naturalHair: own } = doll;
  const style: HairStyle = HAIR_STYLES[doll.hairStyle];

  const worn = (cat: WearableId): Item | undefined => findItem(cat, outfit[cat]);
  const colorOf = (cat: WearableId) => paintOf(outfit, cat) ?? worn(cat)!.color;

  const { dress, shirt, pants } = { dress: worn('dress'), shirt: worn('shirt'), pants: worn('pants') };
  const wearingDress = outfit.dress !== 'none';
  const barefoot = outfit.shoes === 'none';
  const leggings = !wearingDress && pants?.legs?.(colorOf('pants'));
  const stockings = wearingDress && !barefoot && dress?.legs?.(colorOf('dress'));
  const hand = (wearingDress ? dress : shirt)?.hand ?? 'bare';

  const art = (cat: WearableId, part: 'draw' | 'back' | 'front' = 'draw') =>
    worn(cat)?.[part]?.({ color: colorOf(cat), skin, hand }) ?? '';

  const hat = worn('hat');
  const makeup = worn('makeup')?.face?.(colorOf('makeup'));

  const clothes = wearingDress
    ? art('dress')
    : (outfit.shirt === 'none' ? arms(skin) + chest(skin) : '') +
      // Leggings are too snug to have anything under them.
      (leggings ? '' : shorts) +
      vest +
      art('pants') +
      art('shirt');

  return [
    SHADOW,
    HEAD(style.back(hair, hat?.fit, own)),
    BACK(art('accessory', 'back')),
    // Shoes go on before the clothes, so that hems drape over them.
    FEET(
      barefoot
        ? both(bareleg(skin, leggings || undefined))
        : legs(leggings || stockings || [skin]) + both(art('shoes')),
    ),
    BODY(neck(skin) + clothes + art('accessory')),
    HEAD(ears(skin) + face(skin, doll.eye, !!style.open, { freckles: doll.freckles, ...makeup })),
    HEAD(
      style.front(hair, skin, own) +
        // A hood is pulled on over the strands by her ears.
        (style.locks && hat?.fit !== 'hood' ? locks(hair) : '') +
        (hat?.draw ? '' : (style.top?.(hair) ?? '')) +
        art('hat') +
        (hat?.pins ?? ''),
    ),
    BODY(art('accessory', 'front')),
  ];
}

export const DollSvg = memo(
  forwardRef<SVGSVGElement, Props>(function DollSvg({ outfit, viewBox = STAGE, className }, ref) {
    const drawing = useMemo(() => layers(outfit), [outfit]);
    return (
      <svg
        ref={ref}
        viewBox={viewBox}
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <g strokeLinejoin="round" strokeLinecap="round">
          {drawing.map((svg, i) => (
            <Art key={i} svg={svg} />
          ))}
        </g>
      </svg>
    );
  }),
);
