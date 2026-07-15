import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { content } from "@/lib/content";
import { siteUrl } from "@/lib/env";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const profile = await content.getProfile();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${profile.fullName} — ${profile.headline}`,
      template: `%s — ${profile.fullName}`,
    },
    description: profile.shortBio,
    openGraph: {
      type: "website",
      siteName: profile.fullName,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0b0c0e",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
