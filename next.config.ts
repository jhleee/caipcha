import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/records/:path*",
        headers: [{ key: "Vary", value: "User-Agent, Accept" }],
      },
      {
        source: "/records/alternate-header-record",
        headers: [
          {
            key: "Link",
            value: '</machine-mirrors/alternate-header>; rel="alternate"; type="text/html"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
