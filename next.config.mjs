/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pages are still pre-rendered as static HTML. Static export was turned off so Vercel can run
  // the small /api/views endpoint that counts blog reads (needs Upstash Redis env vars, see README-views.md).
  trailingSlash: true,
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  reactStrictMode: true,
};

export default nextConfig;
