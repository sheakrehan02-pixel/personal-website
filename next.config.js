/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com'],
  },
  // Mobile: ensure proper rendering on phones
  poweredByHeader: false,
  compress: true,
}

module.exports = nextConfig

