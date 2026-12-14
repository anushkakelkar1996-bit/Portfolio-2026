import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Stamped once per build. The footer reads this, so "last updated"
  // means "last deployed", not "the moment someone loaded the page".
  env: {
    NEXT_PUBLIC_BUILD_DATE: new Date().toISOString(),
  },
  // Placeholder pages that aren't ready yet. Send visitors home instead
  // of showing [REPLACE] text. Remove a line once its page is real.
  // Cue (motion library) is a static page in public/cue. Serve it at /cue.
  // PostHog's ingest paths end in a slash; keep Next from redirecting them.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      // Analytics, proxied through this domain (see instrumentation-client.ts).
      { source: "/ingest/static/:path*", destination: "https://us-assets.i.posthog.com/static/:path*" },
      { source: "/ingest/array/:path*", destination: "https://us-assets.i.posthog.com/array/:path*" },
      { source: "/ingest/:path*", destination: "https://us.i.posthog.com/:path*" },
      { source: "/cue", destination: "/cue/index.html" },
      { source: "/books", destination: "/books/index.html" },
      { source: "/type", destination: "/type/index.html" },
      { source: "/colour", destination: "/colour/index.html" },
      { source: "/fix-contrast", destination: "/fix-contrast/index.html" },
      { source: "/pixel-posy", destination: "/pixel-posy/index.html" },
    ];
  },
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/work/margin", destination: "/", permanent: false },
      { source: "/work/housecall-pro", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
