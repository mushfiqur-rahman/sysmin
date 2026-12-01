import { localeTags, type Locale } from "@/i18n/config";

/** Formats an ISO "YYYY-MM" string as "Jan 2024" / "يناير 2024" (Gregorian). */
export function formatMonth(iso: string, locale: Locale): string {
  const [y, m] = iso.split("-").map(Number);
  const tag = locale === "ar" ? `${localeTags.ar}-u-ca-gregory` : localeTags.en;
  return new Intl.DateTimeFormat(tag, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, 1)));
}
