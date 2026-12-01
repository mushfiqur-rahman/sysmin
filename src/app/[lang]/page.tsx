import { notFound } from "next/navigation";
import type { IconType } from "react-icons";
import {
  FaAward,
  FaBriefcase,
  FaEnvelope,
  FaGlobe,
  FaGraduationCap,
  FaLanguage,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa6";
import {
  HiOutlineCloud,
  HiOutlineCodeBracket,
  HiOutlineEnvelope,
  HiOutlineServerStack,
} from "react-icons/hi2";
import Header from "@/components/Header";
import { getDictionary } from "@/content";
import { contentUpdated, experiencePeriods, profile } from "@/content/profile";
import { hasLocale, type Locale } from "@/i18n/config";
import { formatMonth } from "@/lib/format";
import { buildJsonLd, serializeJsonLd } from "@/lib/jsonld";

const skillIcons: IconType[] = [
  HiOutlineCloud,
  HiOutlineEnvelope,
  HiOutlineServerStack,
  HiOutlineCodeBracket,
];

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">
      {children}
    </h2>
  );
}

function ExternalLink({
  href,
  children,
  newTabLabel,
  className,
}: {
  href: string;
  children: React.ReactNode;
  newTabLabel: string;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> {newTabLabel}</span>
    </a>
  );
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale: Locale = lang;
  const dict = getDictionary(locale);
  const name = profile.name[locale];
  const jsonLd = buildJsonLd(locale, dict);
  const year = contentUpdated.slice(0, 4);

  const contactLinks = [
    {
      href: `mailto:${profile.email}`,
      label: dict.contact.email,
      value: profile.email,
      Icon: FaEnvelope,
      external: false,
    },
    {
      href: `https://wa.me/${profile.whatsapp.replace("+", "")}`,
      label: dict.contact.whatsapp,
      value: "+880 1737 760068",
      Icon: FaWhatsapp,
      external: true,
    },
    {
      href: profile.linkedin,
      label: dict.contact.linkedin,
      value: "linkedin.com/in/itmushfiq",
      Icon: FaLinkedin,
      external: true,
    },
    {
      href: profile.website,
      label: dict.contact.website,
      value: profile.website.replace(/^https?:\/\/(www\.)?/, ""),
      Icon: FaGlobe,
      external: true,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-accent px-4 py-3 font-semibold text-accent-fg focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {dict.a11y.skipToContent}
      </a>

      <Header locale={locale} dict={dict} />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        {/* Hero */}
        <section aria-labelledby="hero-title" className="border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="text-base font-medium text-accent">{dict.hero.greeting}</p>
              <h1
                id="hero-title"
                className="mt-2 text-4xl font-extrabold tracking-tight text-fg sm:text-5xl lg:text-6xl"
              >
                {name}
              </h1>
              <p className="mt-4 text-xl font-semibold text-fg sm:text-2xl">
                {dict.hero.role}{" "}
                <span className="font-normal text-muted">{dict.hero.employer}</span>
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                {dict.hero.summary}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {dict.hero.badges.map((b) => (
                  <li
                    key={b}
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-fg"
                  >
                    <FaAward aria-hidden="true" className="size-3.5 text-accent" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent px-5 font-semibold text-accent-fg hover:opacity-90"
                >
                  <FaEnvelope aria-hidden="true" />
                  {dict.hero.ctaContact}
                </a>
                <ExternalLink
                  href={profile.linkedin}
                  newTabLabel={dict.a11y.opensInNewTab}
                  className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-border bg-surface px-5 font-semibold text-fg hover:bg-surface-2"
                >
                  <FaLinkedin aria-hidden="true" />
                  {dict.hero.ctaLinkedIn}
                </ExternalLink>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-4">
              {dict.stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col-reverse rounded-2xl border border-border bg-surface p-5"
                >
                  <dt className="mt-1 text-sm leading-snug text-muted">{s.label}</dt>
                  <dd className="text-3xl font-extrabold text-accent" dir="ltr">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* About */}
        <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading id="about-title">{dict.about.heading}</SectionHeading>
          <div className="mt-6 grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              {dict.about.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
            <div className="space-y-6">
              <div className="rounded-2xl border border-border bg-surface p-5">
                <h3 className="flex items-center gap-2 font-semibold text-fg">
                  <FaGraduationCap aria-hidden="true" className="text-accent" />
                  {dict.education.heading}
                </h3>
                <p className="mt-2 text-fg">{dict.education.degree}</p>
                <p className="text-muted">{dict.education.institution}</p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-5">
                <h3 className="flex items-center gap-2 font-semibold text-fg">
                  <FaLanguage aria-hidden="true" className="text-accent" />
                  {dict.languages.heading}
                </h3>
                <dl className="mt-2 space-y-1">
                  {dict.languages.items.map((l) => (
                    <div key={l.name} className="flex flex-wrap gap-x-2">
                      <dt className="font-medium text-fg">{l.name}:</dt>
                      <dd className="text-muted">{l.level}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          aria-labelledby="experience-title"
          className="border-y border-border bg-surface"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <SectionHeading id="experience-title">{dict.experience.heading}</SectionHeading>
            <ol className="mt-8 space-y-6 border-s-2 border-border ps-6">
              {dict.experience.items.map((job) => {
                const period = experiencePeriods[job.id];
                const isCurrent = !period.end;
                return (
                  <li key={job.id} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -start-[33px] top-1.5 grid size-4 place-items-center rounded-full border-2 border-accent bg-surface"
                    />
                    <article className="rounded-2xl border border-border bg-bg p-5">
                      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                        <div>
                          <h3 className="flex items-center gap-2 text-lg font-semibold text-fg">
                            <FaBriefcase aria-hidden="true" className="size-4 shrink-0 text-accent" />
                            {job.role}
                          </h3>
                          <p className="text-fg">
                            {job.company}
                            {job.location && <span className="text-muted"> · {job.location}</span>}
                          </p>
                        </div>
                        <p className="text-sm text-muted">
                          {period.start ? (
                            <>
                              <time dateTime={period.start}>{formatMonth(period.start, locale)}</time>
                              {" – "}
                              {period.end ? (
                                <time dateTime={period.end}>{formatMonth(period.end, locale)}</time>
                              ) : (
                                dict.experience.present
                              )}
                            </>
                          ) : (
                            isCurrent && (
                              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-medium text-fg">
                                {dict.experience.current}
                              </span>
                            )
                          )}
                        </p>
                      </div>
                      {job.bullets.length > 0 && (
                        <ul className="mt-3 list-disc space-y-1 ps-5 text-muted marker:text-accent">
                          {job.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading id="skills-title">{dict.skills.heading}</SectionHeading>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {dict.skills.groups.map((g, i) => {
              const Icon = skillIcons[i % skillIcons.length];
              return (
                <div key={g.title} className="rounded-2xl border border-border bg-surface p-5">
                  <h3 className="flex items-center gap-2 font-semibold text-fg">
                    <Icon aria-hidden="true" className="size-5 text-accent" />
                    {g.title}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li
                        key={s}
                        className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-sm text-fg"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Certifications */}
        <section
          id="certifications"
          aria-labelledby="certifications-title"
          className="border-y border-border bg-surface"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <SectionHeading id="certifications-title">{dict.certifications.heading}</SectionHeading>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {dict.certifications.items.map((c) => (
                <li key={c.name} className="flex gap-3 rounded-2xl border border-border bg-bg p-4">
                  <FaAward aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-semibold leading-snug text-fg">{c.name}</p>
                    <p className="text-sm text-muted">{c.issuer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <SectionHeading id="faq-title">{dict.faq.heading}</SectionHeading>
          <p className="mt-3 text-lg text-muted">{dict.faq.intro}</p>
          <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-surface">
            {dict.faq.items.map((item, i) => (
              <details key={item.q} className="group p-5" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-fg [&::-webkit-details-marker]:hidden">
                  <h3>{item.q}</h3>
                  <span
                    aria-hidden="true"
                    className="text-2xl leading-none text-accent transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="border-t border-border bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <SectionHeading id="contact-title">{dict.contact.heading}</SectionHeading>
            <p className="mt-3 max-w-2xl text-lg text-muted">{dict.contact.body}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {contactLinks.map(({ href, label, value, Icon, external }) => {
                const inner = (
                  <>
                    <Icon aria-hidden="true" className="size-6 shrink-0 text-accent" />
                    <span className="min-w-0">
                      <span className="block font-semibold text-fg">{label}</span>
                      <span className="block break-words text-sm text-muted" dir="ltr">
                        {value}
                      </span>
                    </span>
                  </>
                );
                const cls =
                  "flex h-full items-center gap-3 rounded-2xl border border-border bg-bg p-4 hover:border-accent";
                return (
                  <li key={href}>
                    {external ? (
                      <ExternalLink href={href} newTabLabel={dict.a11y.opensInNewTab} className={cls}>
                        {inner}
                      </ExternalLink>
                    ) : (
                      <a href={href} className={cls}>
                        {inner}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {year} {name}. {dict.footer.rights}
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="/llms.txt" hrefLang="en-US" className="underline underline-offset-4 hover:text-fg">
              {dict.footer.machineReadable}
            </a>
            <a href="#hero-title" className="underline underline-offset-4 hover:text-fg">
              {dict.a11y.backToTop}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

