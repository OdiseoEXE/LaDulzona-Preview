import type { MetadataRoute } from "next";
import { PAGES, PRODUCTS, SITE } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "citricos", ...PRODUCTS.map((p) => `citricos/${p.slug}`), ...PAGES.map((p) => p.slug)];
  return paths.map((p) => ({ url: `${SITE.url}/${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
