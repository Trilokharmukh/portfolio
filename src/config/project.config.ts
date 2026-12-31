import memoryGame from "../../public/images/memory-game.png";

import pokemonExplorer from "../../public/images/pokemon-explorer.png";
import { Project } from "@/types";

export const EARLY_PROJECTS: Project[] = [
  {
    title: "Memory Game",
    description:
      "A card matching game built with vanilla JavaScript. Flip pairs of cards and remember their positions to clear the board.",
    image: memoryGame,
    tags: ["Vanilla JavaScript", "CSS", "HTML"],
    github: "https://github.com/Trilokharmukh/memory-game",
    live: "https://memory-game-mauve-psi.vercel.app/",
  },
  {
    title: "Pokémon Explorer",
    description:
      "A Pokémon browser built with the Next.js App Router, combining server rendering and static generation for fast navigation.",
    image: pokemonExplorer,
    tags: ["Next.js", "React", "Tailwind CSS"],
    github: "https://github.com/Trilokharmukh/pokemon-explorer",
    live: "https://pokemon-explorer-ochre.vercel.app/",
  },
];

export const PROFESSIONAL_PROJECTS = [
  {
    title: "Zilo Dynamic CMS",
    stack: "React · Payload CMS",
    story:
      "Merchandisers needed to change the storefront as campaigns went live. I built a React interface that reads layouts, navigation and themes from Payload. The team can arrange banners, carousels and countdowns, preview the page and publish without a code release.",
  },
  {
    title: "JSW E-commerce Platform",
    stack: "Vue.js · Nuxt.js · Vuex",
    story:
      "I used server rendering and static generation to make product content available on the first request. I managed shared state with Vuex and used caching, image optimization and lazy loading to reduce the work browsers do on page load.",
  },
  {
    title: "Strapi CMS Migration",
    stack: "Contentful · Strapi · Google Cloud Storage",
    story:
      "I migrated content from Contentful to Strapi, rebuilt the content models and set up role-based access for editors. I moved media into Google Cloud Storage and connected a CDN for image delivery.",
  },
  {
    title: "Notification Service",
    stack: "Node.js · Express · SendGrid",
    story:
      "I built a single API for email, WhatsApp, SMS and Slack notifications reaching over 150,000 users. I queued high-volume requests and added retries and logging so delivery failures could be traced and handled.",
  },
  {
    title: "Admin Portal",
    stack: "Next.js · React",
    story:
      "I built a portal where operations teams could maintain vendor records and schedule price changes in advance. I added access controls to restrict who could update sensitive business data.",
  },
];
