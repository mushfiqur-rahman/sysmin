export type ExperienceItem = {
  /** Key into `experiencePeriods` in profile.ts */
  id: string;
  role: string;
  company: string;
  location: string;
  bullets: string[];
};

export type Dictionary = {
  meta: { title: string; description: string; ogAlt: string };
  a11y: {
    skipToContent: string;
    mainNav: string;
    openMenu: string;
    closeMenu: string;
    switchLanguage: string;
    opensInNewTab: string;
    backToTop: string;
  };
  nav: {
    about: string;
    experience: string;
    skills: string;
    certifications: string;
    faq: string;
    contact: string;
  };
  hero: {
    greeting: string;
    role: string;
    employer: string;
    summary: string;
    ctaContact: string;
    ctaLinkedIn: string;
    badges: string[];
  };
  stats: { value: string; label: string }[];
  about: { heading: string; paragraphs: string[] };
  experience: {
    heading: string;
    present: string;
    current: string;
    items: ExperienceItem[];
  };
  skills: { heading: string; groups: { title: string; items: string[] }[] };
  certifications: { heading: string; items: { issuer: string; name: string }[] };
  education: { heading: string; degree: string; institution: string };
  languages: { heading: string; items: { name: string; level: string }[] };
  faq: { heading: string; intro: string; items: { q: string; a: string }[] };
  contact: {
    heading: string;
    body: string;
    email: string;
    whatsapp: string;
    linkedin: string;
    website: string;
  };
  footer: { rights: string; machineReadable: string };
  notFound: { title: string; body: string; home: string };
};
