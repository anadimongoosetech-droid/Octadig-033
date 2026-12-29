const cache = (value) => [{ key: "Cache-Control", value }];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The page scripts attach DOM listeners once, so strict-mode's double mount is off.
  reactStrictMode: false,
  poweredByHeader: false,
  compress: true,
  // Fonts, flags and logos rarely change: let browsers and CDNs keep them.
  async headers() {
    return [
      { source: "/fonts/:path*", headers: cache("public, max-age=31536000, immutable") },
      { source: "/flags/:path*", headers: cache("public, max-age=2592000, stale-while-revalidate=86400") },
      { source: "/assets/:path*", headers: cache("public, max-age=86400, stale-while-revalidate=604800") },
    ];
  },
};
export default nextConfig;
