import type { MetadataRoute } from "next";
import { contentUpdated } from "@/content/profile";
import { locales, localeTags, localeUrl } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [localeTags[l], localeUrl(l)]));
  return locales.map((l) => ({
    url: localeUrl(l),
    lastModified: contentUpdated,
    changeFrequency: "monthly",
    priority: l === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
