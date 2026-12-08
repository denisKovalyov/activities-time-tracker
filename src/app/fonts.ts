import localFont from 'next/font/local';

// Latin + Cyrillic subset of the variable font. The overrides center the
// capitals in the line box; the original metrics put them above the middle.
export const overpass = localFont({
  src: '../assets/fonts/overpass.woff2',
  weight: '100 900',
  variable: '--font-overpass',
  declarations: [
    { prop: 'ascent-override', value: '98.3%' },
    { prop: 'descent-override', value: '28.3%' },
    { prop: 'line-gap-override', value: '0%' },
  ],
});
