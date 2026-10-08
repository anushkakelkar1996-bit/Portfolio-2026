import type { Metadata, Viewport } from "next";
import { DM_Mono, DM_Sans, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/lib/site";
import "./globals.css";

// Newsreader: a soft text serif for your name, headings, and long-form
// reading. It has a real italic, which carries the "one italic word" rule.
// The optical-size axis is left off: it nearly doubles the file size.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
});

// The italic only ever styles one word per headline, so it loads on its
// own without a preload. The page does not wait for it.
const newsreaderItalic = Newsreader({
  variable: "--font-newsreader-italic",
  subsets: ["latin"],
  style: "italic",
  display: "swap",
  preload: false,
});

// DM Sans: the interface voice. Small, quiet, and from the same family as
// DM Mono, so the two read as one system.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

// DM Mono: low contrast and slightly rounded, so the metadata reads like a
// label on a seed packet rather than a terminal.
const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name}, ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#faf8f3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${newsreaderItalic.variable} ${dmMono.variable} ${dmSans.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col bg-surface text-fg">
        <a
          href="#content"
          className="meta sr-only z-50 bg-surface px-4 py-3 text-fg shadow-sm focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
