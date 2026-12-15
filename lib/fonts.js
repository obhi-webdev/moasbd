import { Inter, Noto_Sans_Bengali } from 'next/font/google';

// Self-hosted by Next.js at build time (no Google request from the visitor's browser).
// Noto Sans Bengali draws every Bangla digit clearly (১, ৭ …), which Hind Siliguri did not.
export const inter = Inter({ subsets: ['latin'], variable: '--font-en', display: 'swap' });
export const bangla = Noto_Sans_Bengali({ subsets: ['bengali', 'latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-bn', display: 'swap' });
