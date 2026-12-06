/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: {
    qualities: [75, 80, 95, 100],
  },
  allowedDevOrigins: [
    '192.168.1.13',
    '3000-01kk4f8wc8xtatd7tj3nx9nx1x.cloudspaces.litng.ai'
  ],
};

export default nextConfig;
