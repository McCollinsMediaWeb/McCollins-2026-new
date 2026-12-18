import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/social-media-agency",
        destination: "/social-media-marketing-agency",
        permanent: true,
      },
      {
        source: "/web-development-agency",
        destination: "/website-development-agency",
        permanent: true,
      },
      {
        source: "/brand-development-dubai-and-abudhabi",
        destination: "/brand-development-agency",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
