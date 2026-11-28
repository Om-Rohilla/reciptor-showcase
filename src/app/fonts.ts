import { Inter, IBM_Plex_Mono, VT323 } from 'next/font/google';

// Google Fonts with font-display swap for better performance
export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
});

export const ibmPlexMono = IBM_Plex_Mono({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-ibm-plex-mono',
  preload: true,
});

// VT323 Display Font from Google Fonts
export const vt323 = VT323({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-vt323',
  preload: true,
});

