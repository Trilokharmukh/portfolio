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
      "Built a dynamic interface driven by Payload CMS. Merchandisers can change layouts, navigation and themes, preview campaigns and publish without a code release.",
      "Virtualized product grids and cached pages with TanStack Query so shoppers can open a product and return to the same spot without reloading previous results.",
      "Built a Node.js API layer for requests and sessions. Added regression tests for failed page loads and cache isolation between customers.",
      "Automated XML sitemaps for more than 27,000 product URLs and added canonical tags and structured data to help search engines find the right product pages.",
      "Mentored engineers through code reviews and architecture discussions. Used AI coding tools to ship internal admin features faster.",
    ],
  },
  {
    company: "JSW One Platforms",
    logo: "JSW",
    role: "Associate Software Engineer",
    dates: "Sep 2022 – Sep 2025",
    summary:
      "Built responsive commerce interfaces with React and Vue.js and a notification service reaching over 150,000 users across email, SMS, WhatsApp and Slack.",
    details: [
      "Used server rendering, static generation and on-demand loading in Next.js and Nuxt.js to improve page loads.",
      "Connected Contentful and Strapi so editors could publish independently. Automated deployments to Cloud Run using Cloud Build.",
    ],
  },
];
