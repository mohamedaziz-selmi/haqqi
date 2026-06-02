import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // View transitions are implemented manually (lib/view-transition) for full
  // control over reduced-motion and RTL choreography, so no experimental flag.
};

export default nextConfig;
