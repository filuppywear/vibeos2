import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@vibeos/shared'],
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
};

export default nextConfig;
