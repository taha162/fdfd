import type { Metadata, Viewport } from "next";
import { Cairo, Geist, Geist_Mono } from "next/font/google";

import { content } from "@/lib/content";
import { siteUrl } from "@/lib/env";
import { dictionaries } from "@/lib/i18n/dictionary";
import { getI18n } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/provider";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Cairo powers Arabic mode; the `--font-cairo` variable is swapped in for the
// sans token whenever the document is in Arabic (see globals.css).
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const [profile, { locale }] = await Promise.all([
    content.getProfile(),
    getI18n(),
  ]);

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
      locale: locale === "ar" ? "ar_IQ" : "en_US",
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#0b0c0e",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale, dir } = await getI18n();

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <I18nProvider locale={locale} dictionary={dictionaries[locale]}>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
