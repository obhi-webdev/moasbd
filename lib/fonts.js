import { Inter, Noto_Sans_Bengali } from 'next/font/google';

// Self-hosted by Next.js at build time.
// Noto Sans Bengali draws every Bangla digit clearly (১, ৭ …).
export const inter = Inter({ subsets: ['latin'], variable: '--font-en', display: 'swap' });
export const bangla = Noto_Sans_Bengali({ subsets: ['bengali'], weight: ['400', '500', '600', '700'], variable: '--font-bn', display: 'swap' });