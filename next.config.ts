import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Redirects for legacy URLs
  async redirects() {
    return [
      {
        source: "/components/contact.html",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/services/pdm.html",
        destination: "/",
        permanent: true,
      },
    ];
  },
  // Image optimization configuration
  images: {
    // Allow external images from these domains
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
    // Supported image formats
    formats: ["image/avif", "image/webp"],
    // Quality levels used across the app
    qualities: [75, 80],
  },
  // Reduce unused JS by tree-shaking barrel exports
  experimental: {
    optimizePackageImports: ['lucide-react', '@phosphor-icons/react', '@tiptap/react'],
    // `npm run dev:lean` sets NEXT_DEV_LEAN=1: skip Turbopack's on-disk dev cache, which cost roughly
    // 0.6 to 0.9 GB of RAM over 14 routes in our measurements. Normal `npm run dev` keeps the default (on).
    ...(process.env.NEXT_DEV_LEAN === "1" ? { turbopackFileSystemCacheForDev: false } : {}),
    // Admin image uploads are server actions capped at 4 MB in code.
    serverActions: { bodySizeLimit: "5mb" },
  },
  cacheComponents: true, // required by lib/posts.ts ("use cache", cacheTag, cacheLife)
  // sanitize-html is deliberately NOT external: it is CommonJS and require()s the ESM-only
  // htmlparser2, which Vercel's Node runtime rejects (ERR_REQUIRE_ESM). Bundling it lets
  // Turbopack handle the ESM interop.
  serverExternalPackages: ["mysql2", "pg"],
  async headers() {
    return [
      {
        source: "/admin/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
    ];
  },
};

export default nextConfig;
