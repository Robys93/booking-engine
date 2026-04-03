/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'api.octorate.com' },
    ],
  },
};
export default nextConfig;
