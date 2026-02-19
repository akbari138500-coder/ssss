import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://techpulse.ir";

    // In a real app, you would fetch all posts and categories here
    // For now, let's add static routes and a few demo dynamic ones
    const staticRoutes = ["", "/news", "/ai", "/hardware", "/reviews"].map((route) => ({
        url: `${siteUrl}${route}`,
        lastModified: new Date().toISOString(),
        changeFrequency: "daily" as const,
        priority: route === "" ? 1 : 0.8,
    }));

    // Example demo posts (in reality, fetch these from Supabase)
    const demoSlugs = ["gpt-5-announced", "rtx-5090-review"];
    const dynamicRoutes = demoSlugs.map((slug) => ({
        url: `${siteUrl}/news/${slug}`,
        lastModified: new Date().toISOString(),
        changeFrequency: "weekly" as const,
        priority: 0.6,
    }));

    return [...staticRoutes, ...dynamicRoutes];
}
