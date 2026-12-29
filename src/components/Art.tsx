import { memo } from 'react';

/** One layer of a drawing. It is only redrawn when its own art changes. */
export const Art = memo(function Art({ svg }: { svg: string }) {
  return <g dangerouslySetInnerHTML={{ __html: svg }} />;
});
