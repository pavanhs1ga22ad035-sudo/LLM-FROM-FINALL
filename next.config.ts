import type { NextConfig } from 'next';

const backendBaseUrl = process.env.BACKEND_URL;

const nextConfig: NextConfig = {
  async rewrites() {
    if (!backendBaseUrl) return [];

    return [
      {
        source: '/api/:path*',
        destination: `${backendBaseUrl}/api/:path*`
      }
    ];
  }
};

export default nextConfig;
