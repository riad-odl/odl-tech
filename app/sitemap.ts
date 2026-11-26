import type { MetadataRoute } from "next";
import { SEED_CATEGORIES, SEED_PRODUCTS } from "@/scripts/seed/data/catalog";
import { SEED_BLOG_POSTS, SEED_PAGES } from "@/scripts/seed/data/settings-and-cms";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const staticRoutes = [
    "",
    "/products",
    "/pc-builder",
    "/compare",
    "/brands",
    "/offers",
    "/blog",
    "/stores",
    "/quote",
    "/contact",
    "/track-order",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const categoryRoutes = SEED_CATEGORIES.map((c) => ({
    url: `${baseUrl}/category/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.7,
  }));

  const productRoutes = SEED_PRODUCTS.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const blogRoutes = SEED_BLOG_POSTS.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const cmsRoutes = SEED_PAGES.map((p) => ({
    url: `${baseUrl}/pages/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...blogRoutes, ...cmsRoutes];
}
