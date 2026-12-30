import type { Metadata } from "next";
import { IBM_Plex_Mono, Newsreader, Source_Sans_3 } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StoreProviders } from "@/components/providers/StoreProviders";
import { NoticeGate } from "@/components/ui/NoticeGate";
import { siteConfig } from "@/config/site";
import { getCurrentUser } from "@/server/auth";
import "./globals.css";

const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source-sans", display: "swap" });
const ibmMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-ibm-plex-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: { default: `${siteConfig.name} — ${siteConfig.tagline}`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  robots: { index: false, follow: false },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  return (
    <html lang="en-IN" className={`${newsreader.variable} ${sourceSans.variable} ${ibmMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-porcelain text-ink antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-marine focus:text-porcelain focus:px-4 focus:py-2 focus:text-sm">
          Skip to main content
        </a>
        <StoreProviders initialUser={user}>
          <SiteHeader />
          <main id="main-content" className="flex-1">{children}</main>
          <SiteFooter />
          {siteConfig.noticeGate.enabled ? <NoticeGate /> : null}
        </StoreProviders>
      </body>
    </html>
  );
}
