/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['openai'],
  },
  // Enable for production builds
  poweredByHeader: false,
  reactStrictMode: true,
};

module.exports = nextConfig;
