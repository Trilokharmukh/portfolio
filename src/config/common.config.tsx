import { SocialLink } from "@/types";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaWhatsapp,
  // FaMapMarkerAlt,
} from "react-icons/fa";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    icon: <FaGithub />,
    href: "https://github.com/trilokharmukh",
    label: "GitHub",
    displayValue: "trilokharmukh",
    isDisplayOn: ["Hero", "Contact"],
  },
  {
    icon: <FaLinkedin />,
    href: "https://linkedin.com/in/trilokharmukh/",
    label: "LinkedIn",
    displayValue: "trilokharmukh",
    isDisplayOn: ["Hero", "Contact"],
  },
  {
    icon: <FaEnvelope />,
    href: "mailto:trilokharmukh@gmail.com",
    label: "Email",
    displayValue: "trilokharmukh@gmail.com",
    isDisplayOn: ["Contact", "Hero"],
  },
  {
    icon: <FaPhone />,
    href: "tel:+919770874996",
    label: "Phone",
    displayValue: "+91 9770874996",
    isDisplayOn: ["Contact", "Hero"],
  },
  {
    icon: <FaWhatsapp />,
    href: "https://wa.me/919770874996",
    label: "WhatsApp",
    displayValue: "9770874996",
    isDisplayOn: ["Contact", "Hero"],
  },
  // {
  //   icon: <FaMapMarkerAlt />,
  //   href: "#",
  //   label: "Mumbai, India",
  //   isDisplayOn: ["Contact"],
  // },
];

export const SKILLS = {
  Frontend: [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Vue.js",
    "Nuxt.js",
    "React Native",
    "Tailwind CSS",
  ],
  "Data and APIs": [
    "TanStack Query",
    "Redux Toolkit",
    "Node.js",
    "REST APIs",
    "Payload CMS",
  ],
  "Quality and delivery": [
    "Jest",
    "Sentry",
    "Git",
    "Docker",
    "Google Cloud",
    "CI/CD",
  ],
  "SEO and analytics": [
    "Technical SEO",
    "Google Search Console",
    "Mixpanel",
    "RudderStack",
  ],
  "AI tools": ["Cursor", "OpenAI Codex", "Claude"],
};
