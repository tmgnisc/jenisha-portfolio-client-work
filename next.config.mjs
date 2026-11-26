/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pure static site generation: `next build` prerenders every route to
  // static HTML in `out/` (no Node server needed — deploy to any CDN/static
  // host for the fastest possible loads).
  output: "export",
  // Webflow markup uses plain <img>; skip Next's <Image> optimizer requirement
  // (also required by `output: export`).
  images: { unoptimized: true },
  // Ported Webflow markup is intentionally not linted.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
