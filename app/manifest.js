export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: 'MOAS BD — Digital Marketing Agency',
    short_name: 'MOAS BD',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ff5c00',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
