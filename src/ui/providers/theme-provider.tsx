'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { type ThemeProviderProps } from 'next-themes';

// next-themes adds a script that sets the theme before the page is shown.
// It only needs to run from the server HTML. On the client React 19 warns
// about <script> in components, so there it's marked as data.
const scriptProps =
  typeof window === 'undefined' ? undefined : { type: 'application/json' };

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider scriptProps={scriptProps} {...props}>
      {children}
    </NextThemesProvider>
  );
}
