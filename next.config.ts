import type { NextConfig } from "next";

// Statyczny eksport (folder `out/`) – gotowy do wrzucenia na S3 + CloudFront.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
