import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import { SEED_PAGES } from "@/scripts/seed/data/settings-and-cms";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = SEED_PAGES.find((p) => p.slug === slug);
  if (!page) return { title: "Page Not Found" };
  return { title: page.title_en };
}

export default async function StaticCmsPage({ params }: { params: Promise<{ slug: string }> }) {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const page = SEED_PAGES.find((p) => p.slug === slug);
  if (!page) notFound();

  const title = locale === "bn" ? page.title_bn : page.title_en;
  const content = locale === "bn" ? page.content_bn : page.content_en;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="border-border bg-surface-elevated rounded-2xl border p-6 sm:p-8">
        <h1 className="text-foreground text-2xl font-extrabold">{title}</h1>
        <div className="text-muted-foreground mt-5 space-y-4 text-sm leading-relaxed">
          {content.split("\n").map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
