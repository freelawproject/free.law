import localFont from 'next/font/local';

// Fonts for the 2026 matching-gift campaign (the /2026-match/ page and the
// homepage pop-up). Each one is exposed as a CSS variable, so add
// `campaignFontVariables` to a wrapper element before using them.
//
// The font files are checked in under lib/fonts/ (Latin subsets from Google
// Fonts, SIL Open Font License; see the OFL-*.txt files there) instead of
// being loaded with next/font/google. That loader downloads the fonts from
// Google while the site builds, and a failed download fails the whole build.
const raleway = localFont({
  // A static 700 (the director's-letter banner headline) plus a variable
  // font that covers 800 and 900.
  src: [
    { path: './fonts/raleway-latin-700.woff2', weight: '700', style: 'normal' },
    { path: './fonts/raleway-latin-800-900.woff2', weight: '800 900', style: 'normal' },
  ],
  variable: '--font-raleway',
});
const caslon = localFont({
  src: [
    { path: './fonts/libre-caslon-text-latin-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/libre-caslon-text-latin-400-italic.woff2', weight: '400', style: 'italic' },
    { path: './fonts/libre-caslon-text-latin-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-caslon',
  adjustFontFallback: 'Times New Roman',
});
const plexMono = localFont({
  src: [{ path: './fonts/ibm-plex-mono-latin-500.woff2', weight: '500', style: 'normal' }],
  variable: '--font-plex-mono',
});

export const campaignFontVariables = `${raleway.variable} ${caslon.variable} ${plexMono.variable}`;
