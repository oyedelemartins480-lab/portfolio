import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async headers() {
    const week = "public, max-age=604800, stale-while-revalidate=2592000";
    return [
      { source: "/img/:path*", headers: [{ key: "Cache-Control", value: week }] },
      { source: "/shots/:path*", headers: [{ key: "Cache-Control", value: week }] },
      { source: "/notes/:path*", headers: [{ key: "Cache-Control", value: week }] },
    ];
  },
  async redirects() {
    return [
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/projects/:slug", destination: "/work/:slug", permanent: true },
      { source: "/blog", destination: "/writing", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/work/swat", destination: "/work/ulsu", permanent: true },
    ];
  },
};

export default nextConfig;
