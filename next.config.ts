import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  async headers() {
    // Extract domain from API URL for CSP
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';
    const apiDomain = apiUrl ? new URL(apiUrl).origin : '';

    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Content-Security-Policy',
            value: `default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https:; connect-src 'self' ${apiDomain}; font-src 'self' data: https://use.typekit.net;`,
          },
        ],
      },
    ];
  },
  output: 'standalone',
  devIndicators: false,
};

export default nextConfig;
