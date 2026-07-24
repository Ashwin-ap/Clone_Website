/**
 * All homepage copy, stats, logos and link lists live here so the §5 sections
 * render 1:1 from data. British English + USD, matching stripe.com/in.
 */

export const nav = {
  items: ["Products", "Solutions", "Developers", "Resources", "Pricing"],
  // Which items show a dropdown caret (dropdowns are non-opening in this clone).
  hasCaret: ["Products", "Solutions", "Developers", "Resources"],
};

export const hero = {
  eyebrowLabel: "Global GDP running on Stripe:",
  eyebrowValue: "1.68577805%",
  headingLead: "Financial infrastructure to",
  headingAccent: " grow your revenue.",
  headingMuted:
    " Accept payments, offer financial services and implement custom revenue models – from your first transaction to your billionth.",
  cta: "Request an invite",
  logos: ["Marriott", "Figma", "Woo", "Vercel", "Uber", "Anthropic", "Lightspeed"],
};

export type Solution = {
  title: string;
  span?: "wide" | "normal";
  mock: string; // key the section switches on to render a bespoke UI mock
};

export const flexibleSolutions = {
  headingLead: "Flexible solutions for every business model.",
  headingMuted:
    "Grow your business with a comprehensive set of payments and financial tools – designed to work individually or together.",
  cards: [
    { title: "Accept and optimise payments globally – online and in person", span: "wide", mock: "payments" },
    { title: "Enable any billing model", mock: "billing" },
    { title: "Monetise through agentic commerce", mock: "agentic" },
    { title: "Create a card issuing programme", mock: "issuing" },
    { title: "Access borderless money movement with stablecoins and crypto", mock: "crypto" },
    { title: "Embed payments in your platform", span: "wide", mock: "connect" },
  ] as Solution[],
  banner: {
    kicker: "stripe sessions",
    heading: "Building the economic infrastructure for AI",
    cta: "Watch now",
  },
};

export const backbone = {
  heading: "The backbone of global commerce",
  stats: [
    { value: "135+", label: "currencies and payment methods supported" },
    { value: "US$1.9tn", label: "in payments volume processed in 2025" },
    { value: "99.999%", label: "historical uptime for Stripe services" },
    { value: "200m+", label: "active subscriptions managed on Stripe Billing" },
  ],
};

export const enterprise = {
  headingLead: "Powering businesses of all sizes.",
  headingMuted: "Run your business on a reliable platform that adapts to your needs.",
  sub: {
    title: "Transform your enterprise with agile financial infrastructure",
    body: "50% of Fortune 100 companies have used Stripe to grow their businesses and unlock new revenue with agility and speed – powering everything from global expansion to embedded finance.",
    cta: "Stripe for enterprises",
  },
  hertz: {
    logo: "H",
    title: "Hertz unifies commerce with Stripe.",
    cta: "Read the story",
    stats: [
      { value: "160", label: "countries" },
      { value: "11k+", label: "locations globally" },
    ],
    products: "Products used: Payments, Terminal, Connect, Radar and Stripe Sigma.",
  },
  accordion: [
    { logo: "URBN", title: "URBN consolidates $5 billion in online and in-store revenue onto Stripe." },
    { logo: "Instacart", title: "Instacart powers online grocery delivery with Stripe." },
    { logo: "Le Monde", title: "Le Monde improves local and international payments with Stripe." },
  ],
  experts: {
    heading: "Realise value faster with dedicated experts",
    cols: [
      { title: "Professional services", cta: "View services" },
      { title: "Stripe-certified experts", cta: "View partners" },
      { title: "Support plans", cta: "View plans" },
    ],
  },
};

export const startups = {
  headingLead: "Build a foundation for your startup that enables faster growth",
  body: "From stablecoin pioneers to 78% of the Forbes AI 50, Stripe helps startups build what's next on easy-to-integrate financial infrastructure.",
  cta: "Stripe for startups",
  stories: [
    { name: "Lovable", quote: "Lovable grows into a vibe-coding juggernaut with Stripe.", tint: "from-[#ff8fab] to-[#a855f7]" },
    { name: "Gamma", quote: "Gamma expands to US$100m ARR and 70 million users with Stripe.", tint: "from-[#fbbf7c] to-[#f472b6]" },
    { name: "Runway", quote: "Runway protects developer time with no-code solutions from Stripe.", tint: "from-[#67e8f9] to-[#6366f1]" },
    { name: "Supabase", quote: "Supabase delivers its backend service to 150 countries with Stripe.", tint: "from-[#86efac] to-[#22c55e]" },
    { name: "Linear", quote: "Linear scales its subscription business globally with Stripe.", tint: "from-[#a5b4fc] to-[#6366f1]" },
    { name: "ElevenLabs", quote: "ElevenLabs monetises voice AI at scale with Stripe Billing.", tint: "from-[#fda4af] to-[#e879f9]" },
  ],
  promos: [
    {
      title: "Stripe Startups programme",
      body: "Access financial benefits, a focused community, and expert resources to help your startup grow.",
      cta: "Apply now",
      tint: "from-[#7a5cff] to-[#b18cff]",
    },
    {
      title: "Stripe Atlas",
      body: "Incorporate and get everything you need to fundraise, bank, and accept payments in two business days.",
      cta: "Start your company",
      tint: "from-[#ffb347] to-[#ff7a45]",
    },
  ],
};

export const platforms = {
  headingLead: "Make your SaaS platform a complete financial operating system",
  body: "From the Fortune 100 to the Forbes Cloud 100, vertical SaaS platforms use Stripe to expand their product offerings, grow revenue, and delight users.",
  cta: "Stripe for platforms",
  benefits: [
    {
      title: "Get to market faster.",
      body: "Launch and scale payments products with lower operational overhead using embedded components and no-code tools.",
      cta: "Read the guide",
    },
    {
      title: "Grow new lines of revenue.",
      body: "Monetise platform transactions – including payments, card interchange and financing fees.",
      cta: "Read the guide",
    },
    {
      title: "Manage platform risk.",
      body: "Stay ahead of global regulations with tools for compliance, credit risk, fraud prevention and account security.",
      cta: "Read the guide",
    },
  ],
  testimonial: {
    quote:
      "With Stripe, we have a global technology partner to help our customers – from Canadian yoga studios to British boxing classes – keep growing and evolving in a new wellness world.",
    name: "Kurtis Moyer",
    role: "Lead Product Manager of Payments, Mindbody",
  },
  logos: ["Mindbody", "Jobber", "Substack", "Lightspeed"],
};

export const infrastructure = {
  headingLead: "Reliable, extensible infrastructure for every stack.",
  headingMuted: "Adapt Stripe to your business needs with flexible integration options.",
  ctas: { docs: "View developer docs", github: "View Stripe's GitHub" },
  connectMuted:
    "Orchestrate payments across multiple processors, build custom workflows, and connect to third parties using APIs, partner apps or pre-built integrations.",
  scaleMuted:
    "Handle thousands of transactions per second with consistent speed and reliability, even during peak traffic periods.",
  pathsMuted:
    "With AI-powered support, rich documentation, and built-in debugging tools, you can quickly get started with the best option for your business.",
  connect: {
    title: "Connect to existing systems.",
    inputs: ["ERP", "CRM", "Subscriptions", "Legacy billing", "Booking system"],
    middle: ["SDK", "Event Destinations", "App Marketplace", "Data Pipeline"],
    outputs: ["Orchestration", "PSP", "PSP", "PSP", "PSP"],
    partners: ["Salesforce", "SAP", "Adobe", "Snowflake"],
  },
  scale: {
    title: "Scale with confidence.",
    stats: [
      { value: "500m+", label: "API requests per day" },
      { value: "10k+", label: "API requests per second" },
      { value: "150k+", label: "transactions per minute" },
    ],
  },
  paths: {
    title: "Choose an integration path.",
    cards: [
      { title: "Don't code?", body: "Set up billing, take in-person payments, or share a payment link – right from the Stripe Dashboard, no code required.", cta: "Explore no-code", mock: "nocode" },
      { title: "Use a pre-integrated platform.", body: "Browse our directory of platforms that integrate Stripe with website-building tools.", cta: "See directory", mock: "directory" },
      { title: "Build your own integration.", body: "Use our SDKs, APIs, MCP server and AI developer tools to build and maintain your own integration with Stripe.", cta: "Get started", mock: "code" },
    ],
  },
};

export const whatsHappening = {
  headingLead: "What's happening",
  headingMuted: "See the latest from Stripe.",
  featured: {
    kicker: "Annual letter 2025",
    body: "Businesses on Stripe generated US$1.9tn in 2025. Our annual letter explores the trends defining the internet economy – including steeper growth for newer businesses, faster international expansion, stablecoin progress, agentic commerce, and more.",
    cta: "Read the letter",
  },
  thumbnails: [
    { title: "150K+ users have their best day ever this BFCM", tint: "from-[#6366f1] to-[#a855f7]" },
    { title: "The Tidemark Vertical SaaS report, powered by Stripe data", tint: "from-[#0ea5e9] to-[#22d3ee]" },
    { title: "Tobi Lütke and John Collison on building for the long term", tint: "from-[#f59e0b] to-[#ef4444]" },
  ],
};

export const bookOfWeek = {
  heading: "Book of the week",
  headingMuted: "Entrepreneurship starts with ideas.",
  book: {
    title: "Passionate Mothers, Powerful Sons",
    subtitle: "The Lives of Jennie Jerome Churchill and Sara Delano Roosevelt",
    author: "Charlotte Gray",
  },
  body: "For more ideas that deserve to be more widely known, see our in-house publications:",
  chips: ["Stripe Press", "Works in Progress"],
};

export const finalCta = {
  heading: "Ready to get started?",
  body: "Create an account instantly, or contact us to design a custom package for your business.",
  cta: "Contact sales",
  items: [
    { title: "See what you'll pay", body: "Integrated per-transaction pricing with no hidden fees.", cta: "Pricing details" },
    { title: "Start building", body: "Get up and running with Stripe in as little as 10 minutes.", cta: "Integration options" },
  ],
};

export const footer = {
  columns: [
    {
      heading: "Products and pricing",
      links: [
        "Pricing", "Atlas", "Authorization Boost", "Billing", "Capital", "Capital for platforms", "Checkout",
        "Climate", "Connect", "Crypto", "Crypto Onramp", "Data Pipeline", "Elements", "Financial Connections",
        "Global Payouts", "Identity", "Invoicing", "Issuing", "Link", "Managed Payments", "Payment links",
        "Payment methods", "Payments", "Radar", "Revenue Recognition", "Stripe Sigma", "Subscriptions", "Tax",
        "Terminal", "Treasury", "Treasury for platforms", "Usage-based billing",
      ],
    },
    {
      heading: "Solutions",
      links: [
        "Enterprises", "Startups", "Agentic commerce", "Cryptocurrency", "E-commerce", "Embedded finance",
        "Finance automation", "Global businesses", "In-app payments", "Marketplaces", "Platforms", "SaaS",
        "AI companies", "Creator economy", "Gaming", "Hospitality, travel and leisure", "Insurance",
        "Media and entertainment", "Non-profits", "Professional services", "Public sector", "Retail",
      ],
      extra: {
        heading: "Developers",
        links: ["Documentation", "API reference", "API status", "API changelog", "Libraries and SDKs", "Stripe Projects", "Developer blog"],
      },
    },
    {
      heading: "Integrations and custom solutions",
      links: ["Stripe App Marketplace", "Stripe Partner ecosystem", "Professional services"],
      extra: {
        heading: "Resources",
        links: [
          "Product roadmap", "Guides", "Customer stories", "Blog", "Community", "Sessions annual conference",
          "Privacy and terms", "Prohibited and restricted businesses", "Licences", "Sitemap", "Cookie settings", "More resources",
        ],
      },
    },
    {
      heading: "Company",
      links: ["Jobs", "Newsroom", "Stripe Press", "Contact sales"],
      extra: {
        heading: "Support",
        links: ["Get support", "Managed support plans", "Sign in"],
      },
    },
  ],
  locale: "India (English)",
  copyright: "© 2026 Stripe, LLC.",
};
