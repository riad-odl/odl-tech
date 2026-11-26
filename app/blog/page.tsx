import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getLocale } from "next-intl/server";
import { SEED_BLOG_POSTS } from "@/scripts/seed/data/settings-and-cms";

export const metadata: Metadata = {
  title: "Tech Blog & Buying Guides",
  description: "PC building guides, laptop buying advice, and tech tips for Bangladesh.",
};

export default async function BlogPage() {
  const locale = await getLocale();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-foreground text-2xl font-extrabold">
        {locale === "bn" ? "ওডিএল টেক ব্লগ" : "ODL Tech Blog & Guides"}
      </h1>
      <p className="text-muted-foreground mt-1 text-sm">
        {locale === "bn"
          ? "ল্যাপটপ, পিসি বিল্ড এবং টেক গাইড"
          : "Practical buying guides and hardware tips tailored for Bangladesh."}
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SEED_BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group border-border bg-surface-elevated hover:border-primary flex flex-col overflow-hidden rounded-2xl border transition hover:shadow-md"
          >
            <div className="bg-muted relative aspect-[16/9]">
              <Image
                src={post.cover_image_url}
                alt={locale === "bn" ? post.title_bn : post.title_en}
                fill
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <span className="text-accent text-[11px] font-bold uppercase">{post.category}</span>
              <h2 className="text-foreground group-hover:text-primary mt-1.5 text-base font-bold">
                {locale === "bn" ? post.title_bn : post.title_en}
              </h2>
              <p className="text-muted-foreground mt-2 line-clamp-2 text-xs">
                {locale === "bn" ? post.excerpt_bn : post.excerpt_en}
              </p>
              <span className="text-primary mt-auto pt-4 text-xs font-bold">Read More →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
