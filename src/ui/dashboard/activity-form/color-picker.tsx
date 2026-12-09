'use client';

import { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { Eyedropper } from '@phosphor-icons/react';

import { Input } from '@/ui/common/form/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/ui/common/popover';
import { getRandomValue } from '@/lib/utils/common';
import { cn } from '@/lib/utils/common';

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

const SWATCH =
  'h-[34px] w-[34px] rounded-full transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card';
const SELECTED =
  'shadow-[0_0_0_3px_hsl(var(--card)),0_0_0_5px_hsl(var(--foreground))]';

export function ColorPicker({
  value,
  onChange,
}: {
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

  return (
    <div
      role="radiogroup"
      aria-label="Colour"
      className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start"
    >
      {COLORS.map((color) => (
        <button
          key={color}
          type="button"
          role="radio"
          aria-checked={hex === color}
          aria-label={`#${color}`}
          className={cn(SWATCH, hex === color && SELECTED)}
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
            className={cn(SWATCH, 'relative', isCustom && SELECTED)}
            style={{
              background:
                custom?.length === 6
                  ? `#${custom}`
                  : 'conic-gradient(#EF5B3A, #F5B841, #7FD1A8, #8FC1D4, #B7A6E8, #EF5B3A)',
            }}
            onClick={() => custom && onChange(custom)}
          >
            <span className="absolute -bottom-1 -right-1 flex h-[18px] w-[18px] items-center justify-center rounded-full border bg-card text-foreground">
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
            value={custom ?? hex}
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
