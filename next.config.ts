import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Stamped once per build. The footer reads this, so "last updated"
  // means "last deployed", not "the moment someone loaded the page".
  env: {
    NEXT_PUBLIC_BUILD_DATE: new Date().toISOString(),
  },
  // Placeholder pages that aren't ready yet. Send visitors home instead
  // of showing [REPLACE] text. Remove a line once its page is real.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/work/margin", destination: "/", permanent: false },
      { source: "/work/housecall-pro", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
