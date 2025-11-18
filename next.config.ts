import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90, 100]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'x-custom-header',
            value: 'my custom header value'
          }
        ]
      },
      {
        source: '/animations/:path*',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/octet-stream'
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      }
    ];
  },
  eslint: {
    ignoreDuringBuilds: true
  },
  webpack: config => {
    config.resolve.alias['@react-native-async-storage/async-storage'] =
      path.resolve(__dirname, 'src/utils/asyncStorageShim.js');
    return config;
  }
};

export default nextConfig;
