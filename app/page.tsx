import Link from "next/link";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import {
  Cpu,
  Gamepad2,
  Laptop,
  MapPin,
  Monitor,
  MonitorSpeaker,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
  Wallet,
  Wifi,
} from "lucide-react";
import { getCategoryTree, getHomePageData } from "@/server/queries/catalog";
import { HeroSlider } from "@/components/home/HeroSlider";
import { FlashSaleSection } from "@/components/home/FlashSaleSection";
import { ProductCard } from "@/components/product/ProductCard";

const CATEGORY_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Laptop,
  MonitorSpeaker,
  Cpu,
  Monitor,
  Smartphone,
  Wifi,
  Gamepad2,
  Sparkles,
};

export default async function HomePage() {
  const [locale, t, categories, homeData] = await Promise.all([
    getLocale(),
    getTranslations("home"),
    getCategoryTree(),
    getHomePageData(),
  ]);

  const flatFeaturedCats = categories
    .flatMap((c) => [c, ...c.children])
    .filter((c) => c.is_featured)
    .slice(0, 10);

  const promoBanners = homeData.banners.filter((b) => b.placement !== "hero");

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-6">
      {/* Hero Slider */}
      <HeroSlider banners={homeData.banners} />

      {/* Featured Categories */}
      <section>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-foreground text-xl font-extrabold sm:text-2xl">
              {t("featuredCategories")}
            </h2>
            <p className="text-muted-foreground text-sm">{t("featuredCategoriesSub")}</p>
          </div>
          <Link href="/products" className="text-primary text-sm font-semibold hover:underline">
            {t("viewAll")} →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-10">
          {flatFeaturedCats.map((cat) => {
            const Icon = (cat.icon && CATEGORY_ICON_MAP[cat.icon]) || Cpu;
            return (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="border-border bg-surface-elevated hover:border-primary flex flex-col items-center justify-center rounded-xl border p-4 text-center transition hover:shadow-sm"
              >
                <div className="bg-primary/10 text-primary flex h-11 w-11 items-center justify-center rounded-full">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-foreground mt-2.5 text-xs font-semibold">
                  {locale === "bn" ? cat.name_bn : cat.name_en}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Flash Sale */}
      <FlashSaleSection endsAt={homeData.flashSaleEnd} products={homeData.flashSaleProducts} />

      {/* Featured Products */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-foreground text-xl font-extrabold sm:text-2xl">
            {t("featuredProducts")}
          </h2>
          <Link href="/products" className="text-primary text-sm font-semibold hover:underline">
            {t("viewAll")} →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {homeData.featuredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Promo Banners */}
      {promoBanners.length > 0 && (
        <section className="grid gap-4 md:grid-cols-2">
          {promoBanners.slice(0, 2).map((b) => (
            <Link
              key={b.id}
              href={b.cta_url ?? "/products"}
              className="group bg-secondary relative overflow-hidden rounded-2xl p-6 text-white shadow-sm"
            >
              <Image
                src={b.image_url}
                alt={locale === "bn" ? b.title_bn : b.title_en}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-30 transition duration-300 group-hover:scale-105"
              />
              <div className="relative z-10 max-w-md">
                <h3 className="text-lg font-extrabold sm:text-xl">
                  {locale === "bn" ? b.title_bn : b.title_en}
                </h3>
                {(b.subtitle_en || b.subtitle_bn) && (
                  <p className="mt-1.5 text-xs text-slate-200 sm:text-sm">
                    {locale === "bn" ? b.subtitle_bn : b.subtitle_en}
                  </p>
                )}
                <span className="bg-accent mt-4 inline-block rounded-lg px-4 py-2 text-xs font-bold text-white">
                  {locale === "bn" ? b.cta_text_bn : b.cta_text_en} →
                </span>
              </div>
            </Link>
          ))}
        </section>
      )}

      {/* New Arrivals */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-foreground text-xl font-extrabold sm:text-2xl">{t("newArrivals")}</h2>
          <Link
            href="/products?sort=newest"
            className="text-primary text-sm font-semibold hover:underline"
          >
            {t("viewAll")} →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {homeData.newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-foreground text-xl font-extrabold sm:text-2xl">{t("bestSellers")}</h2>
          <Link href="/products" className="text-primary text-sm font-semibold hover:underline">
            {t("viewAll")} →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {homeData.bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Brand Strip */}
      <section className="border-border bg-surface-elevated rounded-2xl border p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-foreground text-lg font-extrabold">{t("shopByBrand")}</h2>
          <Link href="/brands" className="text-primary text-xs font-semibold hover:underline">
            {t("viewAll")} →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-10">
          {homeData.brands.map((brand) => (
            <Link
              key={brand.slug}
              href={`/products?brand=${brand.slug}`}
              className="border-border bg-surface text-secondary hover:border-primary hover:text-primary flex items-center justify-center rounded-xl border px-3 py-3 text-sm font-bold tracking-tight transition"
            >
              {brand.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Trust / Value Props */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: ShieldCheck, title: t("why1Title"), desc: t("why1Desc") },
          { icon: Truck, title: t("why2Title"), desc: t("why2Desc") },
          { icon: Wallet, title: t("why3Title"), desc: t("why3Desc") },
          { icon: MapPin, title: t("why4Title"), desc: t("why4Desc") },
        ].map((item) => (
          <div
            key={item.title}
            className="border-border bg-surface-elevated flex items-start gap-3.5 rounded-xl border p-4"
          >
            <div className="bg-primary/10 text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
              <item.icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-foreground text-sm font-bold">{item.title}</h3>
              <p className="text-muted-foreground mt-1 text-xs leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
