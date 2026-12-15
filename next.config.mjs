/** @type {import('next').NextConfig} */
const nextConfig = {
  // Builds a fully static site into /out — upload it to any hosting (cPanel, Vercel, Netlify, Cloudflare Pages).
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  reactStrictMode: true,
};

export default nextConfig;
