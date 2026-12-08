import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";

import { seoConfig } from "../data/seo";

import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = seoConfig.url.replace(/\/+$/, "");

const indexable =
  process.env.SITE_INDEXABLE === "true" && Boolean(siteUrl);

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,

  title: {
    default: seoConfig.title,
    template: "%s | LEXORA ADVOCACIA",
  },

  description: seoConfig.description,

  keywords: seoConfig.keywords,

  applicationName: seoConfig.name,

  authors: [
    {
      name: seoConfig.name,
    },
  ],

  creator: seoConfig.name,
  publisher: seoConfig.name,

  robots: {
    index: indexable,
    follow: indexable,
    googleBot: {
      index: indexable,
      follow: indexable,
    },
  },

  openGraph: {
    type: "website",
    locale: seoConfig.locale,
    url: siteUrl || undefined,
    siteName: seoConfig.name,
    title: seoConfig.title,
    description: seoConfig.description,
  },

  twitter: {
    card: "summary_large_image",
    title: seoConfig.title,
    description: seoConfig.description,
  },

  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${cormorant.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
