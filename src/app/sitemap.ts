import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { getSiteUrl } from "@/lib/site-url";

/** Update when page content changes meaningfully. */
const LAST_MODIFIED = new Date("2026-12-25");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();

  return siteConfig.nav.map((item) => ({
    url: item.href === "/" ? `${base}/` : `${base}${item.href}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));
}
