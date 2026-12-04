import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The brochure PDF lives outside /public so it can only be fetched through the lead form.
  outputFileTracingIncludes: { "/api/brochure/[slug]": ["./private/brochures/**"] },
  // BackRoots is now Nandana: keep old links and bookmarks working.
  async redirects() {
    return [
      { source: "/projects/backroots", destination: "/projects/nandana", permanent: true },
      { source: "/projects/vajra-residences", destination: "/projects", permanent: false },
      { source: "/backroots", destination: "/projects/nandana", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
