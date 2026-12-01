import ar from "@/content/ar";
import en from "@/content/en";
import { experiencePeriods, profile } from "@/content/profile";
import { localeUrl } from "@/i18n/config";

/** llms.txt: a plain-Markdown summary for LLM crawlers and AI assistants. */
export function GET() {
  const jobs = en.experience.items
    .map((j) => {
      const p = experiencePeriods[j.id];
      const when = p.start ? `${p.start} to ${p.end ?? "present"}` : "current";
      const where = j.location ? `, ${j.location}` : "";
      const bullets = j.bullets.map((b) => `  - ${b}`).join("\n");
      return `- **${j.role}**, ${j.company}${where} (${when})${bullets ? `\n${bullets}` : ""}`;
    })
    .join("\n");

  const body = `# ${profile.name.en} (${profile.name.ar})

> ${en.meta.description}

## Pages

- [English profile](${localeUrl("en")}): full portfolio in US English
- [الملف بالعربية](${localeUrl("ar")}): ${ar.meta.description}

## About

${en.about.paragraphs.join("\n\n")}

## Experience

${jobs}

## Core competencies

${en.skills.groups.map((g) => `- ${g.title}: ${g.items.join(", ")}`).join("\n")}

## Certifications

${en.certifications.items.map((c) => `- ${c.name} (${c.issuer})`).join("\n")}

## Education

- ${en.education.degree}, ${en.education.institution}

## Languages

${en.languages.items.map((l) => `- ${l.name}: ${l.level}`).join("\n")}

## FAQ

${en.faq.items.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Contact

- Email: ${profile.email}
- WhatsApp: ${profile.whatsapp}
- LinkedIn: ${profile.linkedin}
- Website: ${profile.website}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
