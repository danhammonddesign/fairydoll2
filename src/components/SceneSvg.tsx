import { forwardRef, memo } from 'react';
import { PICTURE, STAGE } from '../art/body';
import { sceneOf } from '../data/scenes';
import { Art } from './Art';

interface Props {
  scene: string;
  className?: string;
  /** Framed like a photo, for buttons, instead of filling the stage. */
  framed?: boolean;
}

/** The place behind the doll, lined up with her because it shares her stage. */
export const SceneSvg = memo(
  forwardRef<SVGSVGElement, Props>(function SceneSvg({ scene, className = '', framed = false }, ref) {
    return (
      <svg
        ref={ref}
        viewBox={framed ? PICTURE : STAGE}
        preserveAspectRatio={framed ? 'xMidYMid slice' : 'xMidYMid meet'}
        className={`${framed ? '' : 'overflow-visible'} ${className}`}
        aria-hidden
      >
        <g strokeLinejoin="round" strokeLinecap="round">
          <Art svg={sceneOf(scene).draw()} />
        </g>
      </svg>
    );
  }),
);
