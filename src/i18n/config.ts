export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** BCP 47 tags used for hreflang, og:locale and JSON-LD inLanguage. */
export const localeTags: Record<Locale, string> = {
  en: "en-US",
  ar: "ar-SA",
};

export const ogLocales: Record<Locale, string> = {
  en: "en_US",
  ar: "ar_SA",
};

export const localeDir: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  ar: "rtl",
};

export const localeNames: Record<Locale, string> = {
  en: "English",
  ar: "العربية",
};

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/**
 * Public site origin. Set NEXT_PUBLIC_SITE_URL in the deployment environment
 * (for example https://mushfiqur.dev). Used for canonical URLs, hreflang,
 * the sitemap, robots.txt, Open Graph and JSON-LD.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const localeUrl = (locale: Locale) => `${siteUrl}/${locale}`;
