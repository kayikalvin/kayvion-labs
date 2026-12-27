// Services shown on the homepage. Also used for the Service structured data
// (see schema.js), so the page and the JSON-LD always match.
//
//   body     — short lead line (shown first)
//   details  — what the service covers, in plain words
//   forWho   — who it's a good fit for
//   examples — case-study slugs from projectdata.js (linked as "Example work")
//
// Keep every claim factual: AI search tools quote this text directly.
export const SERVICES = [
  {
    id: "01",
    title: "Software Engineering",
    body: "Enterprise systems, SaaS platforms, and full-stack applications engineered to production-grade standards. We write code meant to last.",
    details:
      "We build custom software around how your organisation actually works: internal tools, client portals, admin dashboards and SaaS products, from the database to the interface. You work directly with the engineers building it, with weekly updates and a shared code repository throughout.",
    forWho:
      "Organisations replacing spreadsheets or off-the-shelf tools that no longer fit.",
    examples: [
      "matakiri-admin-dashboard-content-management-system",
      "matakiri-client-portal-community-organisation-website",
    ],
  },
  {
    id: "02",
    title: "AI & Machine Learning",
    body: "Predictive models, NLP pipelines, computer vision, and ML inference systems — deployed in the real world, not just notebooks.",
    details:
      "We take machine learning from experiment to a working feature: models that classify or predict from your data, natural language processing for text, computer vision for images, and the systems that serve those models inside a real product. We can build a new AI tool or add AI features to a system you already have.",
    forWho:
      "Teams with data they want to turn into predictions or automated decisions.",
    examples: ["sonar-rock-vs-mine-ui"],
  },
  {
    id: "03",
    title: "Web Sites & Web Apps",
    body: "High-performance web applications and native mobile experiences. Designed to convert, built to scale without rewrites.",
    details:
      "Landing pages, multi-page business websites, online stores and custom web apps that load fast on mobile networks and are built to rank in search. Prices start at KES 35,000 for a landing page, KES 65,000 for a business website, KES 95,000 for an online store and KES 150,000 for a web app or custom system, with a detailed quote before you commit.",
    forWho:
      "Businesses, schools and non-profits that need a professional website or an online service.",
    examples: [
      "xgene-labs-molecular-diagnostics-website",
      "siprosa-foundation-educational-non-profit-website",
      "harrington-cole-llp-legal-services-website",
    ],
  },
  // {
  //   id: "04",
  //   title: "Cloud Architecture",
  //   body: "AWS, Azure, GCP — migration, infrastructure-as-code, and managed cloud at every scale. Resilient, observable, cost-efficient.",
  // },
  // {
  //   id: "05",
  //   title: "Cybersecurity",
  //   body: "Threat modelling, penetration testing, compliance, and continuous monitoring. Security that ships with your product, not after.",
  // },
  {
    id: "06",
    title: "Data & Analytics",
    body: "Pipelines, warehouses, dashboards, and forecasting models. From raw logs to decisions your leadership will act on.",
    details:
      "We bring together the data you already collect, from your systems, forms and spreadsheets, into dashboards and reports your team can act on. When you need to plan ahead, we build forecasting models on top of that data.",
    forWho: "Leadership teams that need clear, up-to-date numbers to make decisions.",
    examples: ["matakiri-admin-dashboard-content-management-system"],
  },
  {
    id: "07",
    title: "API & Integration",
    body: "RESTful APIs, microservices, and enterprise integration that eliminates silos, reduces latency, and unlocks velocity.",
    details:
      "We connect your systems to each other and to the services your customers already use, including M-Pesa payments, WhatsApp and click-to-call, and we build REST APIs that your other teams and partners can rely on.",
    forWho:
      "Organisations whose systems don't talk to each other, or that need mobile payments.",
    examples: [
      "xgene-labs-molecular-diagnostics-website",
      "dantra-limited-fmcg-distributor-website",
      "ask-for-transport-nairobi-booking-service-platform",
    ],
  },
  // {
  //   id: "08",
  //   title: "Business Automation",
  //   body: "Workflow design and intelligent automation that multiplies throughput. We find the friction and engineer it out.",
  // },
  {
    id: "09",
    title: "Technology Consulting",
    body: "Roadmapping, architecture reviews, digital transformation. Strategic advisory from engineers who have shipped, not just advised.",
    details:
      "Before you spend on a build, we help you decide what to build and how: technology roadmaps, architecture and code reviews, and practical advice on moving paper or manual processes online. The advice comes from engineers who build and maintain systems every day.",
    forWho:
      "Organisations planning a new system, or unsure whether an existing one is worth keeping.",
    examples: [],
  },
];
