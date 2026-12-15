import { Inter, Hind_Siliguri } from 'next/font/google';

// Self-hosted by Next.js at build time (no Google request from the visitor's browser).
export const inter = Inter({ subsets: ['latin'], variable: '--font-en', display: 'swap' });
export const hind = Hind_Siliguri({ subsets: ['bengali', 'latin'], weight: ['400', '500', '600', '700'], variable: '--font-bn', display: 'swap' });
