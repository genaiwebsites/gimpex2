/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      { source: '/products/terman-ctc', destination: '/products/teaman-ctc', permanent: true },
      { source: '/products/rotovane', destination: '/products/rotorvane', permanent: true },
      { source: '/product-detail', destination: '/products/rotorvane', permanent: true },
    ];
  },
};

export default nextConfig;
