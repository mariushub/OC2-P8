import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FavoritesProvider } from "@/components/FavoritesProvider";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import { getSiteSchema } from "@/lib/structured-data";
import "./globals.css";

/** Font of the mockup (Inter), self-hosted by Next.js at build time. */
const inter = Inter({ subsets: ["latin"] });

/** Default metadata of every page: each page can override or complete it. */
export const metadata: Metadata = {
  // Turns relative URLs (canonical, sharing images) into absolute ones
  metadataBase: new URL(SITE_URL),
  // Pages set their own title, e.g. "Appartement cosy" becomes "Appartement cosy | Kasa"
  title: {
    default: "Kasa",
    template: "%s | Kasa",
  },
  description:
    "Kasa, location d’appartements et de maisons entre particuliers partout en France.",
  openGraph: {
    siteName: "Kasa",
    locale: "fr_FR",
    type: "website",
  },
};

/** Layout shared by every page: header, main content and footer. */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Some browser extensions add classes to <html> before React loads: this only
    // ignores attribute differences on this element, not in its children
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.className} flex min-h-screen flex-col`}>
        {/* Lets keyboard users jump over the navigation */}
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-[10px] focus:bg-white focus:px-4 focus:py-2"
        >
          Aller au contenu
        </a>

        <Header />

        <main
          id="contenu"
          className="mx-auto w-full max-w-[1147px] flex-1 px-4 py-[51px] lg:py-10"
        >
          {/* Shares the favorites with every page */}
          <FavoritesProvider>{children}</FavoritesProvider>
        </main>

        <Footer />

        <JsonLd data={getSiteSchema()} />
      </body>
    </html>
  );
}
