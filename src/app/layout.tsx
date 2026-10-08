import type { Metadata, Viewport } from "next";
import { DM_Mono, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/lib/site";
import "./globals.css";

// Newsreader: a soft text serif with an optical-size axis, so the same
// family looks delicate at display sizes and sturdy at 18px body. It has a
// real italic, which carries the "one italic word" rule.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

// The italic only ever styles one word per headline, so it loads on its
// own without a preload. The page does not wait for it.
const newsreaderItalic = Newsreader({
  variable: "--font-newsreader-italic",
  subsets: ["latin"],
  style: "italic",
  axes: ["opsz"],
  display: "swap",
  preload: false,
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
  themeColor: "#f1ebdd",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${newsreaderItalic.variable} ${dmMono.variable} antialiased`}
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
