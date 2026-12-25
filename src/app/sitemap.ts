import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { url: "/", lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: "/urunler", lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: "/bayilik", lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: "/hikayemiz", lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: "/iletisim", lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: "/terms", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: "/privacy", lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];

  return pages.map((page) => ({
    url: `${SITE_URL}${page.url}`,
    lastModified: page.lastModified,
    changeFrequency: page.changeFrequency as MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: page.priority,
  }));
}
