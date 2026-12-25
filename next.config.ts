import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin'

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
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
