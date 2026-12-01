import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Poppins } from "next/font/google";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content";
import {
  hasLocale,
  localeDir,
  locales,
  localeTags,
  localeUrl,
  ogLocales,
  siteUrl,
} from "@/i18n/config";
import { profile } from "@/content/profile";
import "../globals.css";

const inter = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1118" },
  ],
};

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  const other = locales.filter((l) => l !== lang);

  return {
    metadataBase: new URL(siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    applicationName: profile.name.en,
    authors: [{ name: profile.name.en, url: siteUrl }],
    creator: profile.name.en,
    keywords: [...profile.knowsAbout, "Operations Team Lead", "GCPtraining"],
    alternates: {
      canonical: localeUrl(lang),
      languages: {
        ...Object.fromEntries(
          locales.map((l) => [localeTags[l], localeUrl(l)]),
        ),
        "x-default": localeUrl("en"),
      },
    },
    openGraph: {
      type: "profile",
      url: localeUrl(lang),
      siteName: profile.name.en,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: ogLocales[lang],
      alternateLocale: other.map((l) => ogLocales[l]),
      firstName: "Mushfiqur",
      lastName: "Rahman",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    formatDetection: { telephone: false },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={localeTags[lang]}
      dir={localeDir[lang]}
      className={`${inter.variable} ${plexArabic.variable} antialiased`}
    >
      <body className="min-h-dvh font-sans">
        <link
          rel="alternate"
          type="text/markdown"
          href="/llms.txt"
          title="llms.txt"
        />
        {children}
      </body>
    </html>
  );
}
