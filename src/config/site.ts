import { EXPERIENCES } from "./experience.config";
import {
  PROFESSIONAL_PROJECTS,
  ZILO_WEB,
  EARLY_PROJECTS,
} from "./project.config";
import { SKILLS, SOCIAL_LINKS } from "./common.config";

export const origin = "https://trilokharmukh.vercel.app";
export const title = "Trilok Harmukh | Senior Frontend Engineer";
export const description =
  "Trilok Kumar Harmukh builds B2C quick commerce and B2B e-commerce platforms with React, Next.js, Vue.js and Nuxt.js. Explore his work at Zilo and JSW One.";
export const profiles = SOCIAL_LINKS.filter((link) =>
  ["LinkedIn", "GitHub"].includes(link.label),
);
export const work = [
  { title: "Zilo Web", story: ZILO_WEB.join(" ") },
  ...PROFESSIONAL_PROJECTS,
  ...EARLY_PROJECTS.map((p) => ({ title: p.title, story: p.description })),
];
const person = origin + "/#person";
export const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": origin + "/#profile",
      url: origin + "/",
      name: title,
      description,
      inLanguage: "en",
      mainEntity: { "@id": person },
    },
    {
      "@type": "Person",
      "@id": person,
      name: "Trilok Kumar Harmukh",
      alternateName: "Trilok Harmukh",
      jobTitle: "Senior Frontend Engineer",
      url: origin + "/",
      image: origin + "/images/trilok.jpg",
      sameAs: profiles.map((link) => link.href),
      worksFor: {
        "@type": "Organization",
        name: "Zilo Technology Private Limited",
        url: EXPERIENCES[0].url,
      },
      alumniOf: {
        "@type": "Organization",
        name: EXPERIENCES[1].company,
        url: EXPERIENCES[1].url,
      },
      knowsAbout: Object.values(SKILLS).flat(),
    },
    ...work.map((project) => ({
      "@type": "CreativeWork",
      name: project.title,
      description: project.story,
      contributor: { "@id": person },
    })),
  ],
};
