import { siteData } from "@/data/siteData";
import { services } from "@/data/services";
import { industries } from "@/data/industries";

export default function sitemap() {
  const base = siteData.url;
  const staticRoutes = [
    "",
    "/about-us",
    "/services",
    "/industries",
    "/careers",
    "/faq",
    "/contact-us",
    "/privacy-policy",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const industryRoutes = industries.map((i) => ({
    url: `${base}/industries/${i.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...industryRoutes];
}
