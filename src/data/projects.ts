export type Project = {
  slug: string;
  title: string;
  type: string;
  year: string;
  featured?: boolean;
  summary: string;
  context: string;
  highlights?: string[];
  contribution: string[];
  outcome: string;
  stack: string[];
  url?: string;
  urlLabel?: string;
  accent: string;
  media?: {
    cover: { src: string; alt: string };
    gallery: { src: string; alt: string; label: string; width: number; height: number; scroll?: boolean }[];
  };
};

export const projects: Project[] = [
  {
    slug: "mallard",
    title: "Mallard Construction & Roofing",
    type: "Roofing company website",
    year: "2026 to now",
    featured: true,
    summary: "A family-owned roofing company. I built its FORTIFIED roof page and a hiring page, raised its speed scores, and now look after the site.",
    context: "Mallard Construction & Roofing works in Oklahoma City and Fort Smith. They needed a page that explains the FORTIFIED roof standard to homeowners, and a page that brings in new workers. Their site was also slow on phones, and its old pages were competing with the real ones in Google.",
    highlights: [
      "Homeowners asked why they should upgrade to a better roof. I built a page that answers that question clearly.",
      "They needed new workers, with or without experience. I built a hiring page that takes a candidate from “no experience needed” to the apply button in one scroll.",
      "The site was slow. I raised its PageSpeed score from 67 to 88 on desktop, and from 48 to 73 on mobile.",
      "Old test pages were competing with the real ones in Google. I removed more than 25 of them and gave every page one clear search term.",
    ],
    contribution: [
      "Built the Mallard + FORTIFIED page. It explains the FORTIFIED roof standard to homeowners in storm-prone Oklahoma.",
      "Built the Bet on Yourself page. It takes a candidate from “no experience needed” to the apply button in one scroll.",
      "Found what was slowing the site down and fixed it. I compressed the homepage images by hand, cut the hero video from 10 MB to 2 MB, and shrank a 1 MB chatbot avatar to 80 KB. PageSpeed went from 67 to 88 on desktop and from 48 to 73 on mobile.",
      "Cleaned up the site for Google: removed more than 25 test and duplicate pages from the index, and set one search term for every service and city page.",
      "Now look after the site month to month: updates, backups, monitoring and blog posts.",
    ],
    outcome: "Both pages are live, and the site is faster than when I started. I still work with Mallard today.",
    stack: ["WordPress", "Elementor", "SEO", "Performance"],
    url: "https://www.mallardroofing.com/",
    accent: "#f97316",
    media: {
      cover: { src: "/projects/mallard/cover.jpg", alt: "Mallard Roofing homepage — Trusted Roofing Experts Serving Oklahoma City & Beyond" },
      gallery: [
        { src: "/projects/mallard/cover.jpg", alt: "Mallard Roofing homepage hero", label: "Main site hero", width: 1903, height: 1080 },
        { src: "/projects/mallard/fortified.jpg", alt: "Mallard Roofing + FORTIFIED Roof — Stronger standards. Better preparation for the next storm.", label: "Mallard + FORTIFIED", width: 1903, height: 1080 },
        { src: "/projects/mallard/bet-on-yourself.jpg", alt: "Bet on Yourself recruiting page — now hiring Oklahoma City metro", label: "Bet on Yourself", width: 1903, height: 1080 },
        { src: "/projects/mallard/homepage.jpg", alt: "Full Mallard Roofing homepage from top to footer", label: "Full homepage", width: 1920, height: 9274, scroll: true },
      ],
    },
  },
  {
    slug: "blue-collar-crypto",
    title: "Blue Collar Crypto",
    type: "Crypto community website",
    year: "2025 to 2026",
    featured: true,
    summary: "The front end of a crypto community site. WordPress runs the back end. Next.js runs what you see.",
    context: "Blue Collar Crypto is a crypto community. WordPress runs the back end. The part members see is a separate Next.js app, and that was my part.",
    highlights: [
      "The site can switch themes and accent colors. I built the app shell and the shared style system behind that.",
      "Members sign in, and the app loads its data. I built the sign-in flow and the way the app loads its data.",
      "The app talks to custom WordPress plugins. I worked with a backend developer to agree on how.",
    ],
    contribution: [
      "Built the responsive app shell, and a shared style system so themes and accent colors can switch.",
      "Built the sign-in flow with NextAuth, and the way the app loads its data with TanStack Query.",
      "Worked with a backend developer to agree on how the app and the custom WordPress plugins talk to each other.",
    ],
    outcome: "Members move from page to page without waiting. What they need is close at hand, and the interface got a clean-up. The site is still in testing, with about 50 members and about 60 communities so far.",
    stack: ["Next.js", "React", "Headless WordPress", "TanStack Query", "NextAuth"],
    url: "https://bluecollarcrypto.io/",
    accent: "#159db8",
    media: {
      cover: { src: "/projects/blue-collar-crypto/cover.jpg", alt: "Blue Collar Crypto landing page — Reputation you can't buy, with a live reputation ledger" },
      gallery: [
        { src: "/projects/blue-collar-crypto/cover.jpg", alt: "Blue Collar Crypto landing page hero", label: "Landing hero", width: 1920, height: 1080 },
        { src: "/projects/blue-collar-crypto/community.jpg", alt: "Blue Collar Crypto community feed with notifications panel", label: "Community floor", width: 1920, height: 1080 },
        { src: "/projects/blue-collar-crypto/homepage.jpg", alt: "Full Blue Collar Crypto landing page from top to footer", label: "Full page", width: 1920, height: 4318, scroll: true },
      ],
    },
  },
  {
    slug: "5d-print-factory",
    title: "5D Print Factory",
    type: "Shopify store",
    year: "2024",
    summary: "A Shopify store for an Etsy seller who wanted a shop of their own.",
    context: "5D Print Factory was selling on Etsy. The owner wanted a shop of their own, with the brand on it, that is easier to browse.",
    highlights: [
      "They were selling only on Etsy. I built them a Shopify store with their brand on it.",
      "I reorganized the products and the menus, so items are easier to find.",
      "I set up payment options and smoothed out the day-to-day store routines.",
    ],
    contribution: [
      "Built a custom Shopify store with Liquid.",
      "Reorganized the products and the menus, so items are easier to find.",
      "Set up payment options and improved the day-to-day store routines.",
    ],
    outcome: "The owner now runs the Shopify store alongside Etsy every day.",
    stack: ["Shopify", "Liquid", "E-commerce", "UX"],
    url: "https://5dprintfactory.shop/",
    accent: "#a855f7",
    media: {
      cover: { src: "/projects/5d-print-factory/cover.png", alt: "5D Print Factory storefront shown in a purple project composition" },
      gallery: [
        { src: "/projects/5d-print-factory/cover.png", alt: "5D Print Factory storefront preview", label: "Storefront preview", width: 800, height: 600 },
        { src: "/projects/5d-print-factory/hero.jpg", alt: "5D Print Factory hero — game controller holder banner", label: "Shop hero", width: 1903, height: 1080 },
        { src: "/projects/5d-print-factory/homepage.jpg", alt: "Full 5D Print Factory homepage from top to footer", label: "Full homepage", width: 1920, height: 6252, scroll: true },
      ],
    },
  },
  {
    slug: "chattels",
    title: "Chattels",
    type: "Online marketplace",
    year: "2024 to 2025",
    summary: "An online marketplace for furniture and appliances, where many vendors sell in one place.",
    context: "Chattels needed one store where many vendors could sell. Vendors had to be able to join, get their orders and handle shipping, all in the same place.",
    highlights: [
      "Many vendors, one store. I built the marketplace with WordPress, WooCommerce and Dokan.",
      "Orders and shipping across many vendors get messy. I wrote custom PHP and JavaScript for that, including the shipping logic.",
      "The team needed to keep track of vendors and customers. I built a CRM for it.",
    ],
    contribution: [
      "Built and launched the marketplace with WordPress, WooCommerce and Dokan.",
      "Built a custom CRM to manage vendors and customers.",
      "Extended the platform with custom PHP and JavaScript, including the shipping logic for multiple vendors.",
    ],
    outcome: "65+ vendors joined in the first month. The marketplace grew to 300+ regular users. It ran for about two years, and then it closed. The link above shows an archived copy of how it looked.",
    stack: ["WordPress", "WooCommerce", "Dokan", "PHP", "JavaScript"],
    url: "https://web.archive.org/web/20250514041209/https://chattels.ng/",
    urlLabel: "View archived version",
    accent: "#d6336c",
    media: {
      cover: { src: "/projects/chattels/cover.jpg", alt: "Chattels marketplace homepage — search, categories and a Dining Chair promo banner" },
      gallery: [
        { src: "/projects/chattels/cover.jpg", alt: "Chattels marketplace homepage hero", label: "Storefront hero", width: 1903, height: 1080 },
        { src: "/projects/chattels/vendor-onboarding.jpg", alt: "Chattels vendor onboarding — post your furniture and appliances for free in minutes", label: "Vendor onboarding", width: 1903, height: 1080 },
        { src: "/projects/chattels/homepage.jpg", alt: "Full Chattels homepage from top to footer", label: "Full homepage", width: 1920, height: 7036, scroll: true },
      ],
    },
  },
  {
    slug: "true-faith-journal",
    title: "True Faith Journal",
    type: "Membership website",
    year: "2024",
    summary: "A membership website for devotionals and journaling, with an AI tool that helps members write.",
    context: "True Faith Journal needed one place for devotionals, personal journaling and memberships. Members also had to be able to sign up safely.",
    highlights: [
      "They wanted devotionals, journaling and memberships in one place. I built that.",
      "I built an AI tool that helps members write their journal entries.",
      "I built a daily scripture streak, so members have a reason to come back every day.",
      "Spam signups kept coming after launch. I kept filtering them out.",
    ],
    contribution: [
      "Built the membership features, user roles, and a secure sign-up flow.",
      "Built the AI-assisted journaling and the daily scripture streak.",
      "Kept filtering spam signups after launch.",
    ],
    outcome: "Paying subscribers stayed for more than six months after launch.",
    stack: ["WordPress", "Memberships", "AI integration", "Authentication"],
    url: "https://truefaithjournal.com/",
    accent: "#4c6ef5",
    media: {
      cover: { src: "/projects/true-faith-journal/cover.jpg", alt: "Take True Faith Journal with you — the TFJ mobile app shown on three phones" },
      gallery: [
        { src: "/projects/true-faith-journal/cover.jpg", alt: "True Faith Journal mobile app section with three phones", label: "Mobile app", width: 1799, height: 1080 },
        { src: "/projects/true-faith-journal/ai-tools.jpg", alt: "True Faith Journal premium tools — Ask an Apostle, Ask TFJ and Verse of the Week", label: "AI tools", width: 1790, height: 905 },
        { src: "/projects/true-faith-journal/journal.jpg", alt: "Capture your faith, one journal at a time — the TFJ journal entry composer", label: "Journal composer", width: 1799, height: 1080 },
        { src: "/projects/true-faith-journal/homepage.jpg", alt: "Full True Faith Journal homepage from top to footer", label: "Full homepage", width: 1816, height: 6694, scroll: true },
      ],
    },
  },
];
