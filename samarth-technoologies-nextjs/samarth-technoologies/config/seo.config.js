/**
 * config/seo.config.js
 * ---------------------------------------------------------------
 * Page-wise SEO control panel (no database required).
 *
 * HOW TO UPDATE SEO / METADATA
 * 1. Find the page by its `slug` (the route path, "/" for home).
 * 2. Edit title / description / keywords / og fields directly.
 * 3. Save — Next.js reads this file at build/request time, so
 *    changes show up on the next `npm run dev` refresh or deploy.
 * 4. To add a new static page, copy an existing entry and change
 *    the slug to match the new route.
 * 5. View everything in one place, and export it as JSON, at
 *    /admin/seo (local/dev use — see that page for details).
 *
 * Service detail pages (/consultancy-services/[slug]) generate
 * their SEO automatically from data/services.js, so you only need
 * to edit copy in ONE place for those.
 * ---------------------------------------------------------------
 */

const siteConfig = require("./site.config");

const seoConfig = {
  defaultOgImage: "/images/og-default.svg",
  twitterHandle: "",

  pages: [
    {
      slug: "/",
      title: "Samarth Technoologies | ISO, HACCP & Food Safety Consultancy, Pune",
      description:
        "Samarth Technoologies helps food businesses and manufacturers in Pune & across Maharashtra achieve ISO 9001, ISO 22000, HACCP, GMP, BRC and FSSAI-linked certifications since 2015.",
      keywords:
        "iso 9001 consultancy pune, haccp consultancy pune, food safety consultant maharashtra, gmp consultancy pune, fssai consultant pune",
      canonical: "/",
      ogTitle: "Samarth Technoologies — Food Safety & Management Systems Consultancy",
      ogDescription:
        "Certification consultancy for ISO, HACCP, GMP, BRC and food-safety systems. Based in Pune, serving food businesses across Maharashtra since 2015.",
    },
    {
      slug: "/about-us",
      title: "About Us | Samarth Technoologies, Pune",
      description:
        "Founded in 2015 by Mr. Amrendra Mahamuni, Samarth Technoologies is a QCI-member consultancy in Pune providing certification and accreditation support to food businesses.",
      keywords: "about samarth technoologies, food safety consultant pune, QCI member consultancy",
      canonical: "/about-us",
      ogTitle: "About Samarth Technoologies",
      ogDescription:
        "A Pune-based, QCI-member certification consultancy founded in 2015 by food technologist Amrendra Mahamuni.",
    },
    {
      slug: "/our-team",
      title: "Our Team | Samarth Technoologies",
      description:
        "Meet the consultants behind Samarth Technoologies, led by Founder & Director Mr. Amrendra Mahamuni, a Food Engineering & Technologist and FSSAI FoSTaC trainer.",
      keywords: "samarth technoologies team, amrendra mahamuni, food safety consultants pune",
      canonical: "/our-team",
      ogTitle: "Our Team — Samarth Technoologies",
      ogDescription: "The consultants and trainers behind every certification we deliver.",
    },
    {
      slug: "/consultancy-services",
      title: "Consultancy Services | ISO, HACCP, GMP, BRC & More — Samarth Technoologies",
      description:
        "Explore our full range of certification consultancy services: ISO 9001, ISO 22000, HACCP, GMP, GHP, BRC, FSSC 22000, ISO 45001, ISO 17025, ISO 17020 and more.",
      keywords:
        "iso consultancy services pune, haccp gmp brc consultancy, food safety certification consultant",
      canonical: "/consultancy-services",
      ogTitle: "Consultancy Services — Samarth Technoologies",
      ogDescription: "Fourteen certification and accreditation services under one consultancy.",
    },
    {
      slug: "/food-safety",
      title: "Food Safety Consultancy | Samarth Technoologies, Pune",
      description:
        "Food safety systems, hazard control and FSSAI-aligned compliance support for food processors, dairies, bakeries and exporters across Maharashtra.",
      keywords: "food safety consultant pune, fssai compliance, food safety management system",
      canonical: "/food-safety",
      ogTitle: "Food Safety — Samarth Technoologies",
      ogDescription: "Building food safety systems that hold up to inspection and to daily use.",
    },
    {
      slug: "/careers",
      title: "Careers | Samarth Technoologies",
      description:
        "Current openings at Samarth Technoologies — join a growing team of food safety and management-systems consultants in Pune.",
      keywords: "samarth technoologies careers, food safety consultant jobs pune",
      canonical: "/careers",
      ogTitle: "Careers — Samarth Technoologies",
      ogDescription: "Current openings with our consulting team in Pune.",
    },
    {
      slug: "/contact-us",
      title: "Contact Us | Samarth Technoologies, Pune",
      description:
        "Reach Samarth Technoologies in Dattawadi, Pune for ISO, HACCP, GMP, BRC and food-safety certification consultancy. Call, WhatsApp or send an enquiry.",
      keywords: "contact samarth technoologies, food safety consultant pune contact",
      canonical: "/contact-us",
      ogTitle: "Contact Samarth Technoologies",
      ogDescription: "Based in Dattawadi, Pune — reachable by phone, WhatsApp and email.",
    },
  ],

  // Organisation-level JSON-LD, reused on every page.
  organizationJsonLd: {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.legalName,
    url: siteConfig.url,
    description: siteConfig.description,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneHref,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.addressLines.slice(0, 2).join(", "),
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411030",
      addressCountry: "IN",
    },
    foundingDate: "2015",
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
    },
  },
};

module.exports = seoConfig;
