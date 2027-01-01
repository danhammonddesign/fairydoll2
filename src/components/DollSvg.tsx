import { memo, useMemo, type CSSProperties } from 'react';
import {
  BACK,
  BODY,
  FEET,
  HEAD,
  SHADOW,
  STAGE,
  bareleg,
  chest,
  ears,
  face,
  hemShade,
  legs,
  neck,
  shorts,
  vest,
} from '../art/body';
import { eyes } from '../art/eyes';
import { arms, cheer, hushed } from '../art/garments';
import { both, limb } from '../art/ink';
import { HAIR_STYLES, locks, tuck, type HairStyle } from '../art/hair';
import { dollOf, findItem, paintOf } from '../data';
import type { Trick } from '../data/tricks';
import type { Item, Outfit, WearableId } from '../types';
import { Art } from './Art';
import '../tricks.css';

interface Props {
  outfit: Outfit;
  viewBox?: string;
  className?: string;
  /** Jumping for joy with her hands in the air. */
  happy?: boolean;
  /** What she's in the middle of doing. */
  trick?: Trick;
}

const bareArms = (skin: string) => arms(['bare', skin], limb('M 252 396 C 230 424 214 442 206 466', skin));

type Fx = Partial<Record<'behind' | 'under' | 'over' | 'front', string>>;

/** The whole doll as a stack of drawings, back to front. */
function layers(outfit: Outfit, happy: boolean, handsUp: boolean, fx: Fx = {}, oops = false): string[] {
  const doll = dollOf(outfit);
  const { skin, hair, naturalHair: own } = doll;
  const style: HairStyle = HAIR_STYLES[doll.hairStyle];

  const worn = (cat: WearableId): Item | undefined => findItem(cat, outfit[cat]);
  const colorOf = (cat: WearableId) => paintOf(outfit, cat) ?? worn(cat)!.color;

  const { dress, shirt, pants } = { dress: worn('dress'), shirt: worn('shirt'), pants: worn('pants') };
  const wearingDress = outfit.dress !== 'none';
  const barefoot = outfit.shoes === 'none';
  const leggings = wearingDress
    ? dress?.hem === 'leggings' && dress.legs?.(colorOf('dress'))
    : pants?.legs?.(colorOf('pants'));
  const stockings = wearingDress && !barefoot && dress?.legs?.(colorOf('dress'));
  const hand = handsUp ? 'up' : ((wearingDress ? dress : shirt)?.hand ?? 'bare');

  const bottom = leggings ? undefined : wearingDress ? dress : outfit.pants !== 'none' ? pants : undefined;

  const art = (cat: WearableId, part: 'draw' | 'back' | 'front' = 'draw') =>
    worn(cat)?.[part]?.({ color: colorOf(cat), skin, hand, shoes: !barefoot }) ?? '';
  /** Her extra, named so that tricks can move it. */
  const extra = (part: 'draw' | 'back' | 'front', name: string) => {
    const drawing = art('accessory', part);
    return drawing && `<g class="${name}">${drawing}</g>`;
  };

  const foot = barefoot ? bareleg(skin, leggings || undefined) : art('shoes');
  const hat = worn('hat');
  const makeup = worn('makeup')?.face?.(colorOf('makeup'));

  const clothes = wearingDress
    ? art('dress')
    : (outfit.shirt === 'none' ? bareArms(skin) + chest(skin) : '') +
      // Leggings are too snug to have anything under them.
      (leggings ? '' : shorts) +
      vest +
      art('pants') +
      art('shirt');

  const faceOf = (happy: boolean) =>
    face(skin, eyes(doll.eye, doll.eyeStyle), !!style.open, {
      freckles: doll.freckles,
      ...doll.look,
      ...makeup,
      happy,
    });
  const head = [
    HEAD(
      ears(skin) +
        (oops ? `<g class="before">${faceOf(happy)}</g><g class="after">${faceOf(false)}</g>` : faceOf(happy)),
    ),
    HEAD(
      tuck(style.front(hair, skin, own, hat?.fit), hat?.fit) +
        // A hood is pulled on over the strands by her ears.
        (style.locks && hat?.fit !== 'hood' ? locks(hair) : '') +
        (hat?.draw ? '' : (style.top?.(hair) ?? '')) +
        art('hat') +
        (hat?.pins ?? ''),
    ),
  ];

  return [
    SHADOW,
    HEAD(art('hat', 'back') + tuck(style.back(hair, hat?.fit, own), hat?.fit)),
    BACK(extra('back', 'back')),
    fx.under ? `<g class="fx">${fx.under}</g>` : '',
    // Shoes go on before the clothes, so that hems drape over them.
    FEET(
      (barefoot ? '' : legs(leggings || stockings || [skin])) +
        both(foot + (bottom && bottom.hem !== 'short' ? hemShade(foot, bottom.hem === 'slouch') : '')),
    ),
    // Her big head hides her shoulders, but not hands thrown in the air.
    ...(handsUp
      ? [
          BODY(neck(skin)),
          ...head,
          BODY(cheer(clothes) + extra('draw', 'its') + (oops ? `<g class="after">${hushed(clothes)}</g>` : '')),
        ]
      : [BODY(neck(skin) + clothes + extra('draw', 'its')), ...head]),
    BODY(extra('front', 'front')),
    fx.over ? `<g class="fx">${fx.over}</g>` : '',
  ];
}

export const DollSvg = memo(function DollSvg({ outfit, viewBox = STAGE, className = '', happy = false, trick }: Props) {
  const fx = useMemo(
    () => trick?.fx?.(paintOf(outfit, 'accessory') ?? findItem('accessory', outfit.accessory)!.color),
    [outfit, trick],
  );
  const drawing = useMemo(
    () => layers(outfit, happy || !!trick, happy || !!trick?.up, fx, trick?.oops),
    [outfit, happy, trick, fx],
  );
  const timing = trick && ({ '--t': `${trick.ms}ms`, '--beat': `${trick.beat ?? trick.ms}ms` } as CSSProperties);
  return (
    <svg
      viewBox={viewBox}
      className={trick ? `${className} trick it-${trick.it}` : className}
      style={timing}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <g strokeLinejoin="round" strokeLinecap="round">
        {fx?.behind && (
          <g className="fx">
            <Art svg={fx.behind} />
          </g>
        )}
        {/* Her shadow stays on the ground when she jumps. */}
        <g className={happy ? 'cheer-shadow' : trick ? 'trick-shadow' : undefined}>
          <Art svg={drawing[0]} />
        </g>
        <g className={happy ? 'cheer' : trick ? `she-${trick.she}` : undefined}>
          {drawing.slice(1).map((svg, i) => (
            <Art key={i} svg={svg} />
          ))}
        </g>
        {fx?.front && (
          <g className="fx">
            <Art svg={fx.front} />
          </g>
        )}
      </g>
    </svg>
  );
});
