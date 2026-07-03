import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // HeadScrollSection requests mobile frames through the optimizer at q=65
    qualities: [65, 75],
  },
};

export default nextConfig;
