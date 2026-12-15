import { type ComponentProps, type KeyboardEvent, useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { Eyedropper } from '@phosphor-icons/react';

import { Input } from '@/ui/common/form/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/ui/common/popover';
import { getRandomValue } from '@/lib/utils/common';
import { cn } from '@/lib/utils/common';

const CUSTOM_BADGE_CLASSES = cn(
  'absolute -bottom-1 -right-1 flex h-[18px] w-[18px] items-center',
  'justify-center rounded-full border bg-card text-foreground',
);
const SWATCH_CLASSES = cn(
  'h-[34px] w-[34px] rounded-full transition-[box-shadow,opacity]',
  'disabled:opacity-50',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
  'focus-visible:ring-offset-2 focus-visible:ring-offset-card',
);
const SELECTED_CLASSES =
  'shadow-[0_0_0_3px_hsl(var(--card)),0_0_0_5px_hsl(var(--foreground))]';

// Without "#", like in the form
const COLORS = [
  'F5B841',
  'EF5B3A',
  'F2A3B3',
  'B7A6E8',
  '2D3C92',
  '8FC1D4',
  '7FD1A8',
  '3F8F5A',
  'F7E36B',
  '9DB5BC',
];

export const getRandomColor = () => getRandomValue(COLORS);

// Other props (the label's id, error references) go to the radio group
export function ColorPicker({
  value,
  onChange,
  ...groupProps
}: Omit<ComponentProps<'div'>, 'onChange'> & {
  value: string;
  onChange: (color: string) => void;
}) {
  const hex = value.toUpperCase();
  const isCustom = !COLORS.includes(hex);
  // The last custom colour stays on its swatch after picking a preset
  const [custom, setCustom] = useState(isCustom ? hex : null);

  const changeCustom = (color: string) => {
    setCustom(color);
    onChange(color);
  };

  // A radio group: one Tab stop, arrows select the previous or next colour.
  // Without a custom colour yet, the custom swatch only takes focus, so
  // Enter can open its picker.
  const options = [...COLORS, custom];
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[
      event.key
    ];
    if (!step) return;
    event.preventDefault();

    const radios = [
      ...event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="radio"]',
      ),
    ];
    const focused = radios.indexOf(document.activeElement as HTMLButtonElement);
    const next = focused + step;
    if (next < 0 || next >= radios.length) return;
    if (options[next]) onChange(options[next]);
    radios[next].focus();
  };

  return (
    <div
      {...groupProps}
      role="radiogroup"
      aria-label={groupProps['aria-labelledby'] ? undefined : 'Colour'}
      className="flex flex-wrap items-center gap-2.5"
      onKeyDown={handleKeyDown}
    >
      {COLORS.map((color) => (
        <button
          key={color}
          type="button"
          role="radio"
          aria-checked={hex === color}
          aria-label={`#${color}`}
          tabIndex={hex === color ? 0 : -1}
          className={cn(SWATCH_CLASSES, hex === color && SELECTED_CLASSES)}
          style={{ background: `#${color}` }}
          onClick={() => onChange(color)}
        />
      ))}
      <Popover>
        <PopoverTrigger asChild>
          <button
            type="button"
            role="radio"
            aria-checked={isCustom}
            aria-label="Custom colour"
            tabIndex={isCustom ? 0 : -1}
            className={cn(
              SWATCH_CLASSES,
              'relative',
              isCustom && SELECTED_CLASSES,
            )}
            style={{
              background:
                custom?.length === 6
                  ? `#${custom}`
                  : 'conic-gradient(#EF5B3A, #F5B841, #7FD1A8, #8FC1D4, #B7A6E8, #EF5B3A)',
            }}
            onClick={() => custom && onChange(custom)}
          >
            <span className={CUSTOM_BADGE_CLASSES}>
              <Eyedropper size={10} weight="bold" />
            </span>
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className="flex w-60 flex-col gap-3">
          <HexColorPicker
            className="!h-36 !w-full"
            color={custom?.length === 6 ? `#${custom}` : `#${hex}`}
            onChange={(color) => changeCustom(color.slice(1).toUpperCase())}
          />
          <Input
            aria-label="Hex colour"
            aria-invalid={groupProps['aria-invalid']}
            aria-describedby={groupProps['aria-describedby']}
            value={custom || hex}
            maxLength={6}
            onChange={(event) =>
              changeCustom(
                event.target.value.replace(/[^a-fA-F0-9]/g, '').toUpperCase(),
              )
            }
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
