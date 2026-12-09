/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'flagcdn.com',
      },
    ],
  },
  async redirects() {
    return [
      { source: '/products/terman-ctc', destination: '/products/teaman-ctc', permanent: true },
      { source: '/products/rotovane', destination: '/products/rotorvane', permanent: true },
    ];
  },
};

export default nextConfig;
