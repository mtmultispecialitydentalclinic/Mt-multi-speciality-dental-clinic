import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/our-clinic",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/treatments",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/treatments/:slug",
        destination: "/services/:slug",
        permanent: true,
      },
      {
        source: "/doctors",
        destination: "/dentists",
        permanent: true,
      },
      {
        source: "/doctors/:slug",
        destination: "/dentists/:slug",
        permanent: true,
      },
      {
        source: "/contacts",
        destination: "/contact",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
