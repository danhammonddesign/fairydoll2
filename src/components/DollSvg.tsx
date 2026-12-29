import { forwardRef } from 'react';
import { Body, Face, STAGE, Shorts, Vest } from '../art/body';
import { HAIR_STYLES } from '../art/hair';
import { dollOf, findItem, paintOf } from '../data';
import type { Outfit, WearableId } from '../types';

interface Props {
  outfit: Outfit;
  viewBox?: string;
  className?: string;
}

/**
 * Draws the whole doll. Every category is one layer, stacked back to front:
 * wings → hair → body → face → makeup → shoes → underclothes → clothes → hair →
 * hat → extras.
 */
export const DollSvg = forwardRef<SVGSVGElement, Props>(function DollSvg(
  { outfit, viewBox = STAGE, className },
  ref,
) {
  const doll = dollOf(outfit);
  const hair = HAIR_STYLES[doll.hairStyle];

  const layer = (cat: WearableId, which: 'draw' | 'back' = 'draw') => {
    const item = findItem(cat, outfit[cat]);
    return item?.[which]?.({
      color: paintOf(outfit, cat) ?? item.color,
      skin: doll.skin,
      hair: doll.hair,
      eye: doll.eye,
    });
  };

  const wearingDress = outfit.dress !== 'none';

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <g strokeLinejoin="round" strokeLinecap="round">
        {layer('accessory', 'back')}
        {hair.back?.(doll.hair)}

        <Body skin={doll.skin} />
        <Face doll={doll} />
        {layer('makeup')}

        {/* Shoes go on before the clothes, so hems drape over them instead of
            skates and heels floating on top of a gown. Every hem stops above
            the ankle, which keeps the shoes in view. */}
        {layer('shoes')}

        {wearingDress ? (
          layer('dress')
        ) : (
          <>
            {outfit.pants === 'none' && <Shorts />}
            {outfit.shirt === 'none' && <Vest />}
            {layer('pants')}
            {layer('shirt')}
          </>
        )}

        {hair.front(doll.hair)}
        {layer('hat')}
        {layer('accessory')}
      </g>
    </svg>
  );
});
