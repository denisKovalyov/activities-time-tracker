'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { type ThemeProviderProps } from 'next-themes';

// Prevents the React 19 console error "Encountered a script tag while
// rendering React component" when the theme changes. The next-themes script
// sets the theme before the page is shown and only needs to run from the
// server HTML, so on the client it's marked as data.
const scriptProps =
  typeof window === 'undefined' ? undefined : { type: 'application/json' };

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider scriptProps={scriptProps} {...props}>
      {children}
    </NextThemesProvider>
  );
}
