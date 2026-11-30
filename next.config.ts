import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com'
      }
    ]
  },
  experimental: {
    useOffline: true
  },
  outputFileTracingIncludes: {
    '/*': ['./lib/generated/prisma/**/*'],
  }
};

export default nextConfig;
