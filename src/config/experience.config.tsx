export const EXPERIENCES = [
  {
    company: "Zilo",
    url: "https://www.zilo.one",
    logo: "zilo",
    role: "Senior Software Engineer",
    dates: "Sep 2025 – Present",
    summary:
      "Led frontend architecture for the shopping journey from search through checkout and returns. Integrated Razorpay and added a cash-on-delivery option for eligible orders after a failed payment.",
    details: [
      "Built a Node.js API layer for requests and sessions. Added regression tests for failed page loads and cache isolation between customers.",
      "Automated XML sitemaps for more than 27,000 product URLs and added canonical tags and structured data to help search engines find the right product pages.",
      "Mentored engineers through code reviews and architecture discussions. Used AI coding tools to ship internal admin features faster.",
    ],
  },
  {
    company: "JSW One Platforms",
    logo: "jsw",
    url: "https://www.jswonemsme.com/",
    role: "Associate Software Engineer",
    dates: "Sep 2022 – Sep 2025",
    summary:
      "Built responsive commerce interfaces with React and Vue.js for JSW One’s e-commerce platform.",
    details: [
      "Used server rendering, static generation and on-demand loading in Next.js and Nuxt.js to improve page loads.",
      "Automated deployments to Cloud Run using Cloud Build.",
    ],
  },
] as const;
