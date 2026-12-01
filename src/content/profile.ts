/**
 * Language-independent facts taken from the resume.
 * Anything marked TODO is missing from the resume and needs the owner's input.
 */
export const profile = {
  name: { en: "Mushfiqur Rahman", ar: "مشفق الرحمن" },
  email: "itmushfiq@outlook.com",
  /** E.164 format, from the resume ("880 1737760068 WhatsApp"). */
  whatsapp: "+8801737760068",
  linkedin: "https://www.linkedin.com/in/itmushfiq",
  // TODO: the resume prints "www.itsuppportbee.com" (three p's). Confirm the real domain.
  website: "https://www.itsupportbee.com",
  currentEmployer: {
    name: "Global Compliance Platform (GCPtraining)",
    // TODO: add the employer's official URL once confirmed.
    url: undefined as string | undefined,
  },
  /** Used in JSON-LD knowsAbout. Kept in English because these are product names. */
  knowsAbout: [
    "Microsoft 365 administration",
    "Google Workspace administration",
    "Exchange Online",
    "Microsoft Entra ID",
    "Microsoft Intune",
    "Conditional Access",
    "Zero Trust",
    "Email migration",
    "DNS (SPF, DKIM, DMARC)",
    "Microsoft Teams",
    "SharePoint",
    "Windows administration",
    "Linux installation",
    "Networking (LAN, WAN, VLAN, BGP)",
    "AWS EC2",
    "Amazon Route 53",
    "IT operations",
    "Technical support",
  ],
} as const;

export type Period = { start: string; end?: string };

/** Dates are ISO year-month. `end` undefined means "present". */
export const experiencePeriods: Record<string, Period> = {
  // TODO: start date for the GCPtraining role is not on the resume.
  gcp: { start: "" },
  itsb: { start: "2024-01" },
  innovative: { start: "2023-03", end: "2024-01" },
  dowell: { start: "2022-04", end: "2023-03" },
  microdream: { start: "2021-01", end: "2022-12" },
  aamra: { start: "2020-02", end: "2020-10" },
  chaldal: { start: "2019-04", end: "2020-02" },
};

/** Bump when the content changes. Used for sitemap lastModified and JSON-LD dateModified. */
export const contentUpdated = "2026-12-01";
