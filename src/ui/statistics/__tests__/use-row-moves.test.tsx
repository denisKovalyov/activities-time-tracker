// @vitest-environment jsdom
import { cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useRowMoves } from '@/ui/statistics/use-row-moves';

const ROW_HEIGHT = 32;

// jsdom has no layout, so each row's offsetTop comes from its index
const List = ({ ids }: { ids: string[] }) => {
  const listRef = useRowMoves<HTMLUListElement>();
  return (
    <ul ref={listRef}>
      {ids.map((id, index) => (
        <li key={id} data-row={id} data-top={index * ROW_HEIGHT}>
          {id}
        </li>
      ))}
    </ul>
  );
};

const animate = vi.fn();
let reduceMotion = false;

beforeEach(() => {
  animate.mockClear();
  reduceMotion = false;
  Object.defineProperty(HTMLElement.prototype, 'offsetTop', {
    configurable: true,
    get(this: HTMLElement) {
      return Number(this.dataset.top);
    },
  });
  HTMLElement.prototype.animate = function (this: HTMLElement, ...args) {
    animate(this.dataset.row, args[0]);
    return {} as Animation;
  };
  vi.stubGlobal('matchMedia', () => ({ matches: reduceMotion }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const slide = (from: number) => [
  { transform: `translateY(${from}px)` },
  { transform: 'none' },
];

describe('useRowMoves', () => {
  it('slides rows that swapped places from where they were', () => {
    const { rerender } = render(<List ids={['a', 'b', 'c']} />);
    rerender(<List ids={['b', 'a', 'c']} />);

    expect(animate).toHaveBeenCalledTimes(2);
    expect(animate).toHaveBeenCalledWith('b', slide(ROW_HEIGHT));
    expect(animate).toHaveBeenCalledWith('a', slide(-ROW_HEIGHT));
  });

  it("doesn't slide on the first render or when the order stays", () => {
    const { rerender } = render(<List ids={['a', 'b']} />);
    rerender(<List ids={['a', 'b']} />);

    expect(animate).not.toHaveBeenCalled();
  });

  it("doesn't slide a new row in", () => {
    const { rerender } = render(<List ids={['a']} />);
    rerender(<List ids={['b', 'a']} />);

    expect(animate).toHaveBeenCalledTimes(1);
    expect(animate).toHaveBeenCalledWith('a', slide(-ROW_HEIGHT));
  });

  it("doesn't slide when the system asks to reduce motion", () => {
    reduceMotion = true;
    const { rerender } = render(<List ids={['a', 'b']} />);
    rerender(<List ids={['b', 'a']} />);

    expect(animate).not.toHaveBeenCalled();
  });
});
