import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import { SEED_BLOG_POSTS } from "@/scripts/seed/data/settings-and-cms";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = SEED_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return { title: post.title_en, description: post.excerpt_en };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const post = SEED_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const content = locale === "bn" ? post.content_bn : post.content_en;

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <Link href="/blog" className="text-primary text-xs font-semibold hover:underline">
        ← Back to Blog
      </Link>
      <span className="text-accent mt-4 block text-xs font-bold uppercase">{post.category}</span>
      <h1 className="text-foreground mt-2 text-2xl font-extrabold sm:text-3xl">
        {locale === "bn" ? post.title_bn : post.title_en}
      </h1>
      <div className="bg-muted relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl">
        <Image src={post.cover_image_url} alt={post.title_en} fill className="object-cover" />
      </div>
      <div className="text-foreground mt-6 space-y-4 text-sm leading-relaxed">
        {content.split("\n\n").map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </article>
  );
}
