import Image, { type StaticImageData } from 'next/image';

import { cn } from '@/lib/utils/common';

// A screenshot of the app in the page's theme: both are rendered, CSS shows
// the one that matches
export const ThemedScreenshot = ({
  light,
  dark,
  sizes,
  className,
}: {
  light: StaticImageData;
  dark: StaticImageData;
  sizes: string;
  className?: string;
}) => (
  <>
    <Image
      src={light}
      alt=""
      sizes={sizes}
      className={cn('block dark:hidden', className)}
    />
    <Image
      src={dark}
      alt=""
      sizes={sizes}
      className={cn('hidden dark:block', className)}
    />
  </>
);
