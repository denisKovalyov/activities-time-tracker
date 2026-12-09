import type { Metadata, Viewport } from 'next';
import { ReactNode } from 'react';

import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/ui/common/toaster';
import { overpass } from '@/app/fonts';
import { getAppUrl } from '@/lib/actions/auth/utils/get-app-url';
import '../globals.css';

export const metadata: Metadata = {
  title: {
    template: `%s | ${process.env.APP_SHORT_NAME}`,
    default: process.env.APP_NAME as string,
  },
  icons: {
    icon: '/logo.svg',
  },
  description: `${process.env.APP_DESCRIPTION}`,
  metadataBase: new URL(getAppUrl()),
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${overpass.variable} min-w-[320px] bg-background font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
