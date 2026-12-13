/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */

   agentRules: false,
  experimental: {
    agentUpgrade: false,
    agentFeedback: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.cosmicjs.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;