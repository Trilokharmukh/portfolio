import { origin, description, profiles } from "@/config/site";
export const dynamic = "force-static";
export function GET() {
  return new Response(`# Trilok Kumar Harmukh

> ${description}

## Portfolio

- [Experience](${origin}/#experience): Roles at Zilo and JSW One Platforms.
- [Featured projects](${origin}/#projects): Storefronts, CMS, notifications and internal tools.
- [Technical skills](${origin}/#skills)
- [Early projects](${origin}/#early-projects)
- [Full portfolio in Markdown](${origin}/llms-full.txt)
- [Résumé PDF](${origin}/Trilok_Harmukh_Resume.pdf)

## Profiles

${profiles.map((p) => `- [${p.label}](${p.href})`).join("\n")}
`);
}
