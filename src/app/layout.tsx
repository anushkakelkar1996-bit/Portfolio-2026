import type { Metadata, Viewport } from "next";
import { DM_Mono, DM_Sans, Newsreader } from "next/font/google";
import { Nav } from "@/components/Nav";
import { RevealObserver } from "@/components/RevealObserver";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/lib/site";
import "./globals.css";

// DM Sans: the voice of the whole site. Modern and quiet, with slightly
// softer curves than the usual neo-grotesks.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

// DM Mono: small metadata (CASE 001, 5 MIN READ). Same family as DM Sans,
// so the two read as one system.
const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

// Newsreader italic: only for the one italic word per headline and the Ak
// mark. Loads on its own without a preload; the page never waits for it.
const newsreaderItalic = Newsreader({
  variable: "--font-newsreader-italic",
  subsets: ["latin"],
  style: "italic",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: `${site.name}, ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#fcfcfb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmMono.variable} ${newsreaderItalic.variable}`}
    >
      <body className="flex min-h-svh flex-col bg-surface text-fg">
        <a
          href="#content"
          className="sr-only z-50 rounded-full bg-fg px-4 py-2 text-ui text-surface focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <Nav />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <RevealObserver />
      </body>
    </html>
  );
}
