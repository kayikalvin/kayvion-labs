// schema.js — JSON-LD structured data generators
// These produce plain objects that get JSON.stringify'd inside <SEO jsonLd={[...]} />.
// Reference: https://schema.org and https://developers.google.com/search/docs/appearance/structured-data

import { SITE_URL, SITE_NAME } from "../components/SEO";

/* ─── ORGANIZATION (use on every page, ideally once site-wide) ───────────── */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: "Kayvion",
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    description:
      "ICT services company delivering software engineering, AI & machine learning, cloud architecture, and data analytics for organisations across the country and world wide.",
    email: "info@kayvionlabs.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
    sameAs: [
      "https://linkedin.com/company/kayvionlabs",
      "https://x.com/kayvionlabs",
      "https://github.com/kayvionlabs",
      "https://instagram.com/kayvionlabs",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "info@kayvionlabs.com",
      contactType: "sales",
      areaServed: "Worldwide",
      availableLanguage: ["English", "Swahili"],
    },
  };
}

/* ─── LOCAL BUSINESS (helps with "near me" / local-intent searches) ──────── */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#localbusiness`,
    name: SITE_NAME,
    image: `${SITE_URL}/og-image.png`,
    url: SITE_URL,
    telephone: "", // ⬅ add a phone number if you want this field populated
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
    priceRange: "$$",
    areaServed: ["Kenya",  "Worldwide (remote)"],
  };
}

/* ─── WEBSITE (enables sitelinks search box in some cases) ───────────────── */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

/* ─── SERVICE (one per service offered — use on /services or service detail pages) */
export function serviceSchema({ name, description, serviceType }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: serviceType || name,
    name,
    description,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: ["Kenya",  "Worldwide"],
  };
}

/* ─── ITEM LIST of services (use on home/services page to list all offerings) */
export function serviceListSchema(services) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/#services`,
    name: `${SITE_NAME} services`,
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        serviceType: s.title,
        description: [s.body, s.details].filter(Boolean).join(" "),
        ...(s.forWho && { audience: { "@type": "Audience", audienceType: s.forWho } }),
        url: `${SITE_URL}/#services`,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: [
          { "@type": "Country", name: "Kenya" },
          { "@type": "Place", name: "Worldwide" },
        ],
      },
    })),
  };
}

/* ─── WEB DEVELOPMENT SERVICE WITH STARTING PRICES (use on /get-a-quote) ──── */
// siteTypes: [{ label, from }] — the same list the quote form shows.
export function webDevelopmentServiceSchema(siteTypes) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/get-a-quote#service`,
    name: "Website and web app development",
    serviceType: "Web development",
    description:
      "Custom websites, online stores and web apps for businesses and organisations in Kenya and worldwide, with a detailed quote before you commit.",
    url: `${SITE_URL}/get-a-quote`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "Country", name: "Kenya" },
      { "@type": "Place", name: "Worldwide" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Website and web app packages",
      itemListElement: siteTypes.map((t) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: t.label.trim() },
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: t.from,
          priceCurrency: "KES",
        },
        url: `${SITE_URL}/get-a-quote`,
      })),
    },
  };
}

/* ─── FAQ PAGE (questions must also be visible on the page) ──────────────── */
export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/* ─── CREATIVE WORK / PROJECT (use on each /projects/:slug case study page) */
export function projectSchema(project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    creator: { "@id": `${SITE_URL}/#organization` },
    about: project.sector,
    keywords: project.services?.join(", "),
    url: `${SITE_URL}/projects/${project.id}`,
  };
}

/* ─── BREADCRUMBS (use on project detail pages) ──────────────────────────── */
export function breadcrumbSchema(items) {
  // items: [{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }, ...]
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}