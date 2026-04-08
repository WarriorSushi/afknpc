import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/afknpc',
  images: { unoptimized: true },
};

export default nextConfig;
