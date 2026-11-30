import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Vercel handles optimisation natively — no unoptimized flag needed
    remotePatterns: [],
  },

  // 301 permanent redirect: ghinsberg.com → yossighinsberg.com
  // Ensures all traffic, link equity, and crawl budget consolidates
  // on the canonical domain. Both bare and www variants covered.
  async redirects() {
    return [
      // Flagship keynote renamed: old slug 301s to the new one
      {
        source: "/keynotes/be-brave-in-a-new-world",
        destination: "/keynotes/the-map-has-run-out",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "ghinsberg.com" }],
        destination: "https://yossighinsberg.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ghinsberg.com" }],
        destination: "https://yossighinsberg.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
