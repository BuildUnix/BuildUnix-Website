/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        // Let browsers reuse the overview video and poster between visits.
        // Kept to one day (not "immutable") because the file names are not hashed.
        source: "/media/video/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/portal",
        destination: "https://portal.buildunix.com",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
