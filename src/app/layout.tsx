import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "AK — Product Designer",
  description:
    "Product designer taking systems people don't trust and making them legible enough to act on.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <header className="border-b border-line">
          <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
            <Link
              href="/"
              className="font-mono text-sm uppercase tracking-wider"
            >
              AK
            </Link>
            <nav className="flex items-center gap-8 font-mono text-sm uppercase tracking-wider text-muted">
              <Link href="/#work" className="hover:text-ink transition-colors">
                Work
              </Link>
              <Link href="/about" className="hover:text-ink transition-colors">
                About
              </Link>
              <Link
                href="/ai-process"
                className="hover:text-ink transition-colors"
              >
                AI Process
              </Link>
              <a
                href="mailto:hello@example.com"
                className="hover:text-ink transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 py-8 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted">
            <span>© {new Date().getFullYear()}</span>
            <span>Seattle / Bangalore</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
