import type { Metadata, Viewport } from "next";
import { Courier_Prime, DM_Mono, Homemade_Apple, Inter, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Booted } from "@/components/Booted";
import { MarbleCursor } from "@/components/MarbleCursor";
import { RevealObserver } from "@/components/RevealObserver";
import { site } from "@/lib/site";
import "./globals.css";

// Inter: the voice of the whole site. Regular weight, clean and quiet.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

// DM Mono: small metadata on case studies (CASE 001, 5 MIN READ).
const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

// Newsreader italic: the one italic word per case study headline.
const newsreaderItalic = Newsreader({
  variable: "--font-newsreader-italic",
  subsets: ["latin"],
  style: "italic",
  display: "swap",
  preload: false,
});

// Newsreader Display: section titles and case study headings. Its optical
// size follows the font size, so big headings get the display cut.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

// Only inside two mockups: the margin note and the Digest receipt.
const homemadeApple = Homemade_Apple({
  variable: "--font-homemade-apple",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});
const courierPrime = Courier_Prime({
  variable: "--font-courier-prime",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: `${site.name}, ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL(site.url),
  // Link previews (LinkedIn, Slack, email). The share image is
  // opengraph-image.tsx; pages with their own title add openGraph.title.
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}, ${site.role}`,
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [inter, dmMono, newsreaderItalic, newsreader, homemadeApple, courierPrime]
    .map((f) => f.variable)
    .join(" ");
  return (
    <html lang="en" className={fonts} suppressHydrationWarning>
      <body className="flex min-h-svh flex-col bg-surface text-fg">
        <a
          href="#content"
          className="sr-only z-50 rounded-full bg-fg px-4 py-2 text-ui text-surface focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        {children}
        <RevealObserver />
        <Booted />
        {/* Vercel Web Analytics: counts page views, referrers, countries and devices. No cookies. */}
        <Analytics />
        <MarbleCursor />
      </body>
    </html>
  );
}
