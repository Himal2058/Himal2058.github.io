import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/images/samsung-galaxy-a15.jfif',
        destination: '/images/samsung-galaxy-a15.jpg',
        permanent: true,
      },
      {
        source: '/images/iphone-15.jfif',
        destination: '/images/iphone-15.jpg',
        permanent: true,
      },
      {
        source: '/images/screen-repair-image.jfif',
        destination: '/images/screen-replacement.jpg',
        permanent: true,
      },
    ];
  },
  ...(process.env.GITHUB_PAGES === "true"
    ? {
        output: "export" as const,
        trailingSlash: true,
      }
    : {}),
  images: {
    unoptimized: process.env.GITHUB_PAGES === "true",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
