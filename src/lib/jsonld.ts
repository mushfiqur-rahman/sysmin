import type { Dictionary } from "@/content";
import { contentUpdated, profile } from "@/content/profile";
import { localeTags, localeUrl, siteUrl, type Locale } from "@/i18n/config";

/**
 * One JSON-LD @graph per locale: WebSite, ProfilePage (mainEntity Person),
 * Person, and FAQPage. Stable @id values let search and answer engines
 * merge the English and Arabic pages into one entity.
 */
export function buildJsonLd(locale: Locale, dict: Dictionary) {
  const pageUrl = localeUrl(locale);
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const lang = localeTags[locale];

  const sameAs = [profile.linkedin, profile.website];

  const person = {
    "@type": "Person",
    "@id": personId,
    name: profile.name.en,
    alternateName: profile.name.ar,
    jobTitle: dict.hero.role,
    description: dict.meta.description,
    url: siteUrl,
    image: `${pageUrl}/opengraph-image/default`,
    email: `mailto:${profile.email}`,
    telephone: profile.whatsapp,
    sameAs,
    worksFor: {
      "@type": "Organization",
      name: profile.currentEmployer.name,
      ...(profile.currentEmployer.url ? { url: profile.currentEmployer.url } : {}),
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "National University of Bangladesh",
    },
    hasCredential: dict.certifications.items.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
      credentialCategory: "certification",
      recognizedBy: { "@type": "Organization", name: c.issuer },
    })),
    knowsAbout: profile.knowsAbout,
    knowsLanguage: [
      { "@type": "Language", name: "English", alternateName: "en" },
      { "@type": "Language", name: "Arabic", alternateName: "ar" },
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: dict.hero.role,
      skills: dict.skills.groups.flatMap((g) => g.items).join(", "),
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: profile.name.en,
        inLanguage: ["en-US", "ar-SA"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profilepage`,
        url: pageUrl,
        name: dict.meta.title,
        description: dict.meta.description,
        inLanguage: lang,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        dateModified: contentUpdated,
      },
      person,
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: `${pageUrl}#faq`,
        inLanguage: lang,
        isPartOf: { "@id": `${pageUrl}#profilepage` },
        mainEntity: dict.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

/** Serialise for a <script type="application/ld+json"> tag, escaping "<". */
export const serializeJsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
