import { memo } from 'react';
import { Art } from './Art';

/** A small picture from art/icons.ts. */
export const Icon = memo(function Icon({ art, className }: { art: string; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g strokeLinejoin="round" strokeLinecap="round">
        <Art svg={art} />
      </g>
    </svg>
  );
});
