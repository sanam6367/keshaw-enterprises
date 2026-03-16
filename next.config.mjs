/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  // Use empty turbopack config to silence the warning
  turbopack: {},
  images: {
    remotePatterns: [],
    unoptimized: true,
  },
};

export default nextConfig;
