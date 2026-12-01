import Link from "next/link";
import { MdTranslate } from "react-icons/md";
import type { Dictionary } from "@/content";
import { profile } from "@/content/profile";
import { localeTags, localeNames, type Locale } from "@/i18n/config";
import MobileNav from "./MobileNav";

export const sectionIds = [
  "about",
  "experience",
  "skills",
  "certifications",
  "faq",
  "contact",
] as const;

export default function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const other: Locale = locale === "en" ? "ar" : "en";
  const links = sectionIds.map((id) => ({ href: `#${id}`, label: dict.nav[id] }));

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={`/${locale}`}
          className="inline-flex min-h-10 items-center text-base font-bold tracking-tight text-fg"
        >
          <span aria-hidden="true" className="me-2 inline-grid size-8 place-items-center rounded-lg bg-accent text-sm text-accent-fg">
            MR
          </span>
          <span className="sr-only sm:not-sr-only">{profile.name[locale]}</span>
        </Link>

        <nav aria-label={dict.a11y.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted hover:bg-surface-2 hover:text-fg"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={`/${other}`}
            hrefLang={localeTags[other]}
            lang={localeTags[other]}
            className="inline-flex min-h-10 items-center gap-2 rounded-md border border-border px-3 text-sm font-medium text-fg hover:bg-surface-2"
          >
            <MdTranslate aria-hidden="true" className="size-4" />
            <span>{localeNames[other]}</span>
            <span className="sr-only">: {dict.a11y.switchLanguage}</span>
          </Link>
          <MobileNav
            links={links}
            label={dict.a11y.mainNav}
            openLabel={dict.a11y.openMenu}
            closeLabel={dict.a11y.closeMenu}
          />
        </div>
      </div>
    </header>
  );
}
