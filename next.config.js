/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        pathname: '**',
      },
    ],
  },
  // Enable experimental features if needed
  experimental: {
    // appDir: true, // App Router is now stable in Next.js 14
  },
}

module.exports = nextConfig
