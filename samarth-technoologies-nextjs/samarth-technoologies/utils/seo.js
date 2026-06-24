const seoConfig = require("@/config/seo.config");
const siteConfig = require("@/config/site.config");

/**
 * Look up a page's SEO entry by slug ("/", "/about-us", ...).
 * Falls back to sensible defaults if the slug isn't found, so a
 * missing config entry never breaks a build.
 */
function getSeoEntry(slug) {
  return (
    seoConfig.pages.find((p) => p.slug === slug) || {
      slug,
      title: siteConfig.name,
      description: siteConfig.description,
      keywords: "",
      canonical: slug,
      ogTitle: siteConfig.name,
      ogDescription: siteConfig.description,
    }
  );
}

/**
 * Build a Next.js `Metadata` object for a static page from the
 * SEO config. Use in `export const metadata = buildMetadata("/about-us")`.
 */
function buildMetadata(slug, overrides = {}) {
  const entry = getSeoEntry(slug);
  const url = `${siteConfig.url}${entry.canonical}`;
  const ogImage = entry.ogImage || seoConfig.defaultOgImage;

  return {
    title: entry.title,
    description: entry.description,
    keywords: entry.keywords,
    alternates: { canonical: entry.canonical },
    openGraph: {
      title: entry.ogTitle || entry.title,
      description: entry.ogDescription || entry.description,
      url,
      siteName: siteConfig.name,
      images: [{ url: ogImage }],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: entry.ogTitle || entry.title,
      description: entry.ogDescription || entry.description,
      images: [ogImage],
    },
    ...overrides,
  };
}

/**
 * Build metadata for a dynamic consultancy-service page directly
 * from its entry in data/services.js (single edit point for copy).
 */
function buildServiceMetadata(service) {
  const canonical = `/consultancy-services/${service.slug}`;
  const title = `${service.name} | Samarth Technoologies, Pune`;
  const description = service.summary;

  return {
    title,
    description,
    keywords: `${service.name.toLowerCase()}, ${service.category.toLowerCase()}, pune, maharashtra`,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}${canonical}`,
      siteName: siteConfig.name,
      images: [{ url: seoConfig.defaultOgImage }],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [seoConfig.defaultOgImage],
    },
  };
}

module.exports = { getSeoEntry, buildMetadata, buildServiceMetadata };
