import { useLayoutEffect, useRef } from 'react';

const MOVE_ANIMATION = {
  duration: 500,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
};

// Slides rows to their new place with a FLIP animation. Each row needs a
// `data-row` id, so it can be found again after a render.
export const useRowMoves = <T extends HTMLElement>() => {
  const listRef = useRef<T>(null);
  const tops = useRef(new Map<string, number>());

  // Runs after every render: the running activity's time changes every tick
  // and may move its row over another one
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nextTops = new Map<string, number>();

    for (const item of list.children) {
      if (!(item instanceof HTMLElement) || !item.dataset.row) continue;
      // offsetTop ignores transforms, so a running slide doesn't skew it
      const top = item.offsetTop;
      const previous = tops.current.get(item.dataset.row);
      nextTops.set(item.dataset.row, top);

      if (previous === undefined || previous === top || reduceMotion) continue;
      item.animate(
        [
          { transform: `translateY(${previous - top}px)` },
          { transform: 'none' },
        ],
        MOVE_ANIMATION,
      );
    }
    tops.current = nextTops;
  });

  return listRef;
};
