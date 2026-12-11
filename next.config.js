/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep development chunks separate from production builds.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
};

module.exports = nextConfig;
