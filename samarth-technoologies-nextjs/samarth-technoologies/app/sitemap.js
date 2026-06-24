import siteConfig from "@/config/site.config";
import services from "@/data/services";

export default function sitemap() {
  const staticRoutes = [
    "",
    "/about-us",
    "/our-team",
    "/consultancy-services",
    "/food-safety",
    "/careers",
    "/contact-us",
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const serviceEntries = services.map((service) => ({
    url: `${siteConfig.url}/consultancy-services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...serviceEntries];
}
