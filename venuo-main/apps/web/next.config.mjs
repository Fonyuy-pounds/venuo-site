import createNextIntlPlugin from 'next-intl/plugin';

// ✅ CRITICAL FIX: Use a RELATIVE path string, NOT an absolute path.
// Turbopack in Next.js 16 strictly requires this.
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@venuo/ui'],
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // Optional: Add your security headers back here if needed
};

export default withNextIntl(nextConfig);