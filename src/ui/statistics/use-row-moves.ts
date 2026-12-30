import { useLayoutEffect, useRef } from 'react';

const MOVE_ANIMATION = {
  duration: 500,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
};

// Slides the list's items to their new place when the order changes. React
// moves the elements at once, so each item is drawn back where it was and
// animated to where it is now. Items need a `data-row` id.
export const useRowMoves = <T extends HTMLElement>() => {
  const listRef = useRef<T>(null);
  const tops = useRef(new Map<string, number>());

  // Runs after every render: the running activity's time changes every tick
  // and may move its row past another one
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
