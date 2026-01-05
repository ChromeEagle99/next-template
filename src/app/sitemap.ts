import type { MetadataRoute } from 'next'
import { SITE_URL } from "@/config/site";
import { ROUTES } from "@/config/routes";

export default function sitemap(): MetadataRoute.Sitemap {
    return ROUTES.filter((r) => r.inSitemap && r.indexable && r.visibility === "public")
        .map((r) => ({
            url: `${SITE_URL}${r.path}`,
            lastModified: new Date(),
            ...r.sitemap,
        }));
}