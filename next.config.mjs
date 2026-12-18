/** @type {import('next').NextConfig} */
const localSeoAuditHeaders = process.env.NODE_ENV === 'development'
  ? {
      async headers() {
        return [{
          source: '/:path*',
          headers: [{ key: 'X-Robots-Tag', value: 'index, follow' }],
        }];
      },
    }
  : {};

const nextConfig = {
  ...localSeoAuditHeaders,
  // Keep dev's mutable Webpack output separate from the production build cache.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
