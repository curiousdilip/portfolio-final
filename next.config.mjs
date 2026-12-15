/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */

   agentRules: false,
  experimental: {
    agentUpgrade: false,
    agentFeedback: false,
  },
   productionBrowserSourceMaps: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
       hostname: '**.cosmicjs.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;