import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PROFILE, SITE_CONFIG } from "@/content/profile";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  weight: "500 700",
  variable: "--font-display",
  display: "swap",
  preload: true,
});

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  weight: "400 600",
  variable: "--font-sans",
  display: "swap",
  preload: false,
});

const ibmPlexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${PROFILE.name} — ${PROFILE.roleLine}`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.heroSupport,
  authors: [{ name: PROFILE.name, url: SITE_CONFIG.githubUrl }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${PROFILE.name} — ${PROFILE.roleLine}`,
    description: PROFILE.heroSupport,
    siteName: `${PROFILE.name} Portfolio`,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${PROFILE.name} — ${PROFILE.roleLine}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.roleLine}`,
    description: PROFILE.heroSupport,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${geist.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[var(--paper)] text-[var(--carbon)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
