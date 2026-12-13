/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // fully static site -> ./out
  trailingSlash: true,       // /about/ -> out/about/index.html (works on any static host)
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};
export default nextConfig;
