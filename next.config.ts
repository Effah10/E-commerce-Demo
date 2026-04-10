import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Allow LAN / phone testing against dev server (e.g. http://192.168.0.118:3000) */
  allowedDevOrigins: ["192.168.0.118"],
};

export default nextConfig;
