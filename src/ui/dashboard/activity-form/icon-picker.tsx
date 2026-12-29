import {
  type ComponentProps,
  type KeyboardEvent,
  memo,
  useRef,
  useState,
} from 'react';
import { MagnifyingGlass } from '@phosphor-icons/react';

import { Input } from '@/ui/common/form/input';
import { Icon, icons as iconsMap } from '@/ui/common/icon';
import { cn } from '@/lib/utils/common';

const ICON_BUTTON_CLASSES = cn(
  'flex h-12 items-center justify-center rounded-xl border bg-card',
  'text-foreground transition-[color,background-color,border-color,opacity]',
  'disabled:opacity-50',
  'hover:bg-active focus-visible:outline-none focus-visible:ring-2',
  'focus-visible:ring-ring',
);
const SEARCH_ICON_CLASSES = cn(
  'pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2',
  'text-muted-foreground',
);
const GRID_CLASSES = cn(
  'grid h-40 auto-rows-max grid-cols-[repeat(auto-fill,minmax(44px,1fr))]',
  'gap-1.5 overflow-y-auto rounded-xl p-0.5 transition-colors',
  'aria-[invalid=true]:bg-invalid-group',
);
const EMPTY_CLASSES =
  'flex h-40 items-center justify-center text-sm text-muted-foreground';

const ICONS = Object.keys(iconsMap);

// "PersonSimpleRun" → "Person simple run"
const toLabel = (name: string) =>
  name
    .replace(/(?<=[a-z0-9])(?=[A-Z])/g, ' ')
    .replace(/ \w/g, (s) => s.toLowerCase());

const matches = (name: string, query: string) =>
  name.toLowerCase().includes(query.toLowerCase().replace(/\s+/g, ''));

const ARROWS: Record<string, (columns: number) => number> = {
  ArrowLeft: () => -1,
  ArrowRight: () => 1,
  ArrowUp: (columns) => -columns,
  ArrowDown: (columns) => columns,
};

const IconOption = memo(function IconOption({
  name,
  selected,
  focusable,
  onSelect,
}: {
  name: string;
  selected: boolean;
  focusable: boolean;
  onSelect: (name: string) => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={toLabel(name)}
      data-icon={name}
      tabIndex={focusable ? 0 : -1}
      className={cn(
        ICON_BUTTON_CLASSES,
        selected && 'border-1.5 border-accent bg-active',
      )}
      onClick={() => onSelect(name)}
    >
      <Icon name={name} size={24} />
    </button>
  );
});

// The label's id goes to the search field, the error state to the grid
export function IconPicker({
  selected,
  onSelect,
  'aria-invalid': invalid,
  'aria-describedby': describedBy,
  ...inputProps
}: Omit<ComponentProps<'input'>, 'onSelect'> & {
  selected: string;
  onSelect: (icon: string) => void;
}) {
  const [query, setQuery] = useState('');
  const grid = useRef<HTMLDivElement>(null);

  const found = query ? ICONS.filter((name) => matches(name, query)) : ICONS;
  // Tab reaches the grid once, on the selected icon or the first one
  const focusable = found.includes(selected) ? selected : found[0];

  // Arrows select the next icon, as in a radio group; the column count
  // comes from the layout
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = ARROWS[event.key];
    const buttons = [...(grid.current?.querySelectorAll('button') || [])];
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (!step || index < 0) return;

    const columns = buttons.filter(
      (button) => button.offsetTop === buttons[0].offsetTop,
    ).length;
    const next = buttons[index + step(columns)];
    if (!next) return;

    event.preventDefault();
    next.focus();
    onSelect(next.dataset.icon!);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        <MagnifyingGlass size={16} className={SEARCH_ICON_CLASSES} />
        <Input
          {...inputProps}
          type="search"
          aria-label="Search icons"
          placeholder="Search icons"
          // Without results there is no grid to carry the error
          aria-describedby={found.length ? undefined : describedBy}
          className="pl-10"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          // Enter in the search must not submit the activity
          onKeyDown={(event) => event.key === 'Enter' && event.preventDefault()}
        />
      </div>
      {found.length ? (
        <div
          ref={grid}
          role="radiogroup"
          aria-label="Icon"
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className={GRID_CLASSES}
          onKeyDown={handleKeyDown}
        >
          {found.map((name) => (
            <IconOption
              key={name}
              name={name}
              selected={name === selected}
              focusable={name === focusable}
              onSelect={onSelect}
            />
          ))}
        </div>
      ) : (
        <p className={EMPTY_CLASSES}>No icons for “{query}”</p>
      )}
    </div>
  );
}
