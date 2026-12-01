# Mushfiqur Rahman: portfolio

Bilingual personal portfolio in US English (`/en`) and Saudi Arabic (`/ar`, right-to-left), built with Next.js 16 (App Router), Tailwind CSS 4 and react-icons.

## Run it

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL to the real domain
npm run dev                  # http://localhost:3000 redirects to /en or /ar
npm run build && npm start
```

`The site defaults to `https://sysmin.online`; override `NEXT_PUBLIC_SITE_URL` for previews. Canonical URLs, hreflang, the sitemap, robots.txt, Open Graph and JSON-LD all use it.

## Where things live

| Path | Purpose |
| --- | --- |
| `src/content/en.ts`, `src/content/ar.ts` | All page copy, one file per language |
| `src/content/profile.ts` | Contact details, links, job dates, `contentUpdated` date |
| `src/app/[lang]/` | Root layout (lang, dir, metadata, hreflang), the page, OG image, 404 |
| `src/proxy.ts` | Redirects `/` to `/en` or `/ar` from the browser's Accept-Language |
| `src/lib/jsonld.ts` | Person, ProfilePage, WebSite and FAQPage structured data |
| `src/app/sitemap.ts`, `robots.ts`, `llms.txt/route.ts` | Crawler files |

To edit text, change both language files. When content changes, bump `contentUpdated` in `profile.ts`.

## SEO, AEO and GEO

- Per-locale `<title>`, description, canonical, `hreflang` (`en-US`, `ar-SA`, `x-default`), Open Graph and Twitter cards, generated OG image.
- `sitemap.xml` with language alternates; `robots.txt` that explicitly allows search and AI crawlers.
- JSON-LD `@graph` with a shared `Person` `@id` across both languages, `ProfilePage`, `WebSite` and `FAQPage`.
- Question-and-answer FAQ section written so answer engines can quote it directly.
- `/llms.txt` with a Markdown summary of the profile for AI assistants.

## Accessibility (WCAG 2.2 AA)

Skip link, landmarks, one `h1`, logical heading order, visible focus rings, sections that clear the sticky header, 40px+ touch targets, `prefers-reduced-motion` and `prefers-color-scheme` support, accessible mobile menu (aria-expanded, Escape closes), new-tab warnings on external links, correct `lang`/`dir` per page.

Checked with axe-core (WCAG 2.0/2.1/2.2 A and AA plus best practices) on both languages, light and dark, at 375px and 1280px: 0 violations. Lighthouse: Accessibility 100, Best Practices 100, SEO 100 on both `/en` and `/ar`.
