/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: '/pawfile-demo',
  assetPrefix: '/pawfile-demo/',
  env: { NEXT_PUBLIC_BASE: '/pawfile-demo' },
};
export default nextConfig;
