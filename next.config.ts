import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The chat button shows on Vercel preview builds automatically, and on
  // production only when NEXT_PUBLIC_CHAT_ENABLED=true is set.
  env: {
    NEXT_PUBLIC_CHAT_ON:
      process.env.NEXT_PUBLIC_CHAT_ENABLED === "true" || process.env.VERCEL_ENV === "preview" ? "true" : "",
  },
  // Pin file tracing to this repo so a stray lockfile in a parent folder
  // (e.g. the Windows home directory) is not mistaken for the workspace root.
  outputFileTracingRoot: process.cwd(),
  // Needed for app/global-not-found.tsx (the app has two root layouts).
  experimental: { globalNotFound: true },
  async redirects() {
    return [
      {
        // Merged into the main electronics repair page so the two stop
        // competing for "electronic repair Itahari" searches.
        source: '/electronic-device-repair-itahari',
        destination: '/electronics-repair',
        permanent: true,
      },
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
        source: '/images/redmi-note-13.jfif',
        destination: '/images/redmi-note-13.jpg',
        permanent: true,
      },
      {
        source: '/images/screen-replacement.jfif',
        destination: '/images/screen-replacement.jpg',
        permanent: true,
      },
      {
        source: '/images/screen-repair.jfif',
        destination: '/images/screen-repair.webp',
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
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self' https: data: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https:; frame-ancestors 'self';",
          },
        ],
      },
    ];
  },
  images: {
    unoptimized: process.env.GITHUB_PAGES === "true",
    // Keep generated srcsets at 2560px or below. Larger widths return 400 for
    // smaller source images and were flagged by the crawl.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2560],
    qualities: [60, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
