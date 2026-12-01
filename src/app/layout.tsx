import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import SidePanel from "@/components/SidePanel";
import { SITE } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s · ${SITE.name}` },
  description: SITE.description,
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
  // Link previews (LinkedIn, Slack) show this as the small grey line under the title
  openGraph: { siteName: "Portfolio", type: "website", images: ["/images/finance/dashboard.webp"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2">
          Skip to content
        </a>
        <div className="lg:flex">
          <SidePanel />
          <div className="flex min-h-screen min-w-0 flex-1 flex-col">
            <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8 lg:px-14 lg:py-14">
              {children}
            </main>
            <footer className="mx-auto flex w-full max-w-6xl flex-wrap gap-x-5 gap-y-1 px-5 pb-8 text-sm text-ink-3 sm:px-8 lg:px-14">
              <span>© {new Date().getFullYear()} {SITE.name}</span>
              <a href="/rss.xml" className="hover:text-ink">RSS</a>
              <a href={SITE.github} className="hover:text-ink lg:hidden">GitHub</a>
              <a href={SITE.linkedin} className="hover:text-ink lg:hidden">LinkedIn</a>
            </footer>
          </div>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
