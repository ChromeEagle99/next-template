import type { MetadataRoute } from "next";


type SitemapEntry = MetadataRoute.Sitemap[number];
export type RoutePolicy = {
    /** Is this path meant for anonymous users? */
    visibility: "public" | "private";
    /** Should search engines index it? (public marketing pages yes, dashboards no) */
    indexable: boolean;
    /** Include in sitemap? Usually true only for public+indexable */
    inSitemap: boolean;
};
export type RouteRegistryEntry = RoutePolicy & {
    /** Relative path ONLY (no domain) */
    path: `/${string}`;
    /** Optional sitemap fields */
    sitemap?: Omit<SitemapEntry, "url">;
};


export const ROUTES: RouteRegistryEntry[] = [
    {
      path: "/",
      visibility: "public",
      indexable: true,
      inSitemap: true,
      sitemap: { changeFrequency: "daily", priority: 1.0 },
    },
    {
      path: "/dashboard",
      visibility: "private",
      indexable: false,
      inSitemap: false,
    },
  ];
