import type { MetadataRoute } from 'next'
import { SITE_URL, IS_PROD } from "@/config/site";
import { ROUTES } from "@/config/routes";
export default function robots(): MetadataRoute.Robots {
    if (!IS_PROD) {
      return { rules: { userAgent: "*", disallow: "/" } };
    }
  
    const disallow = ROUTES
      .filter((r) => r.visibility === "private")
      .map((r) => r.path);
  
    return {
      rules: { userAgent: "*", allow: "/", disallow },
      sitemap: `${SITE_URL}/sitemap.xml`,
    };
  }