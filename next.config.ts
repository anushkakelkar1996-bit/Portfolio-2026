import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Stamped once per build. The footer reads this, so "last updated"
  // means "last deployed", not "the moment someone loaded the page".
  env: {
    NEXT_PUBLIC_BUILD_DATE: new Date().toISOString(),
  },
};

export default nextConfig;
