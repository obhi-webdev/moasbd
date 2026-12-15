import './globals.css';
import { inter, hind } from '../lib/fonts';
import { SITE_URL } from '../data/site';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'MOAS BD',
  authors: [{ name: 'MOAS BD' }],
  creator: 'MOAS BD',
  icons: {
    icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/icon-192.png', type: 'image/png', sizes: '192x192' }],
    apple: '/apple-touch-icon.png',
  },
  // After verifying moasbd.com in Google Search Console, paste the code here:
  // verification: { google: 'PASTE-CODE-HERE' },
};

export const viewport = { themeColor: '#ff5c00', width: 'device-width', initialScale: 1 };

// Bangla is the main language. English pages (under /en) set lang="en" on their own wrapper
// and declare it through hreflang, which is what Google uses.
export default function RootLayout({ children }) {
  return (
    <html lang="bn" className={`${inter.variable} ${hind.variable}`}>
      <body>{children}</body>
    </html>
  );
}
