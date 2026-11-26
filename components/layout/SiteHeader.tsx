"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  ChevronDown,
  Cpu,
  GitCompareArrows,
  Heart,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  Truck,
  User,
  X,
} from "lucide-react";
import type { CategoryTreeNode } from "@/server/queries/catalog";
import { useCartStore } from "@/store/cart";
import { useCompareStore } from "@/store/compare";
import { useWishlistStore } from "@/store/wishlist";
import { formatBDT } from "@/lib/utils";

interface SearchHit {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  regular_price: number;
  image_url: string;
  status: string;
}

interface SiteHeaderProps {
  categories: CategoryTreeNode[];
  siteName: string;
  hotline: string;
}

export function SiteHeader({ categories, siteName, hotline }: SiteHeaderProps) {
  const t = useTranslations("nav");
  const locale = (useLocale() === "bn" ? "bn" : "en") as "en" | "bn";
  const router = useRouter();

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const cartCount = useCartStore((s) => s.items.reduce((acc, i) => acc + i.quantity, 0));
  const setDrawerOpen = useCartStore((s) => s.setDrawerOpen);
  const compareCount = useCompareStore((s) => s.items.length);
  const wishlistCount = useWishlistStore((s) => s.items.length);

  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) return;
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
        const data = await res.json();
        setHits(data.results ?? []);
        setSearchOpen(true);
      } catch {
        setHits([]);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  const switchLocale = (nextLocale: "en" | "bn") => {
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000`;
    router.refresh();
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearchOpen(false);
    router.push(`/products?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="border-border bg-surface-elevated sticky top-0 z-40 border-b shadow-sm">
      {/* Top Utility Bar */}
      <div className="bg-secondary text-secondary-foreground text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
          <div className="flex items-center gap-4">
            <a
              href={`tel:${hotline.replace(/[^0-9+]/g, "")}`}
              className="hover:text-accent flex items-center gap-1.5"
            >
              <Phone className="text-accent h-3.5 w-3.5" />
              <span>
                {t("hotline")}: <strong>{hotline}</strong>
              </span>
            </a>
            <Link href="/stores" className="hover:text-accent hidden items-center gap-1 sm:flex">
              <MapPin className="text-accent h-3.5 w-3.5" />
              <span>{t("storeLocator")}</span>
            </Link>
            <Link
              href="/track-order"
              className="hover:text-accent hidden items-center gap-1 md:flex"
            >
              <Truck className="text-accent h-3.5 w-3.5" />
              <span>{t("trackOrder")}</span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/quote" className="hover:text-accent hidden sm:inline">
              {t("quote")}
            </Link>
            <div className="flex items-center overflow-hidden rounded border border-white/20">
              <button
                type="button"
                onClick={() => switchLocale("en")}
                className={`px-2 py-0.5 text-[11px] font-semibold transition ${
                  locale === "en" ? "bg-accent text-white" : "hover:bg-white/10"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => switchLocale("bn")}
                className={`px-2 py-0.5 text-[11px] font-semibold transition ${
                  locale === "bn" ? "bg-accent text-white" : "hover:bg-white/10"
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="border-border text-foreground rounded-lg border p-2 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link href="/" className="flex shrink-0 items-center" aria-label={siteName}>
            <Image
              src="/brand/logo.svg"
              alt={siteName}
              width={165}
              height={36}
              priority
              className="h-9 w-auto"
            />
          </Link>
        </div>

        {/* Live Search with Autocomplete */}
        <div ref={searchRef} className="relative hidden max-w-xl flex-1 md:block">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => hits.length > 0 && setSearchOpen(true)}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchPlaceholder")}
              className="border-border bg-surface text-foreground focus:border-primary focus:ring-primary/20 w-full rounded-lg border py-2.5 pr-11 pl-4 text-sm transition outline-none focus:ring-2"
            />
            <button
              type="submit"
              aria-label="Search"
              className="bg-primary text-primary-foreground hover:bg-primary/90 absolute top-1/2 right-1.5 -translate-y-1/2 rounded-md p-1.5 transition"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {searchOpen && query.trim().length >= 2 && (
            <div className="border-border bg-surface-elevated absolute top-full right-0 left-0 z-50 mt-1.5 overflow-hidden rounded-xl border shadow-xl">
              {hits.length === 0 ? (
                <p className="text-muted-foreground p-4 text-center text-sm">{t("noResults")}</p>
              ) : (
                <ul className="divide-border max-h-96 divide-y overflow-y-auto">
                  {hits.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="hover:bg-muted flex items-center gap-3 p-3 transition"
                      >
                        <Image
                          src={item.image_url}
                          alt={item.name}
                          width={48}
                          height={48}
                          className="border-border h-12 w-12 rounded-md border object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-foreground truncate text-sm font-medium">
                            {item.name}
                          </p>
                          <p className="text-muted-foreground text-xs">{item.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-primary text-sm font-bold">
                            {formatBDT(item.price, locale)}
                          </p>
                          {item.regular_price > item.price && (
                            <p className="text-muted-foreground text-xs line-through">
                              {formatBDT(item.regular_price, locale)}
                            </p>
                          )}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Action Icons + PC Builder */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/pc-builder"
            className="bg-accent text-accent-foreground hover:bg-accent/90 hidden items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold shadow-sm transition sm:flex"
          >
            <Cpu className="h-4 w-4" />
            <span>{t("pcBuilder")}</span>
          </Link>

          <Link
            href="/compare"
            aria-label={t("compare")}
            className="text-foreground hover:bg-muted relative flex flex-col items-center rounded-lg p-2 transition"
          >
            <GitCompareArrows className="h-5 w-5" />
            {mounted && compareCount > 0 && (
              <span className="bg-primary absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white">
                {compareCount}
              </span>
            )}
          </Link>

          <Link
            href="/account/wishlist"
            aria-label={t("wishlist")}
            className="text-foreground hover:bg-muted relative flex flex-col items-center rounded-lg p-2 transition"
          >
            <Heart className="h-5 w-5" />
            {mounted && wishlistCount > 0 && (
              <span className="bg-accent absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={t("cart")}
            className="text-foreground hover:bg-muted relative flex flex-col items-center rounded-lg p-2 transition"
          >
            <ShoppingCart className="h-5 w-5" />
            {mounted && cartCount > 0 && (
              <span className="bg-primary absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            href="/account"
            aria-label={t("account")}
            className="border-border text-foreground hover:bg-muted flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition"
          >
            <User className="h-4 w-4" />
            <span className="hidden lg:inline">{t("account")}</span>
          </Link>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="border-border border-t px-4 py-2 md:hidden">
        <form onSubmit={handleSearchSubmit} className="relative">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="border-border bg-surface focus:border-primary w-full rounded-lg border py-2 pr-10 pl-3 text-sm outline-none"
          />
          <button
            type="submit"
            aria-label="Search"
            className="bg-primary absolute top-1/2 right-1.5 -translate-y-1/2 rounded p-1 text-white"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* Desktop Mega Menu Bar */}
      <nav
        aria-label="Main categories"
        className="border-border bg-surface hidden border-t lg:block"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-1 px-4">
          {categories.map((cat) => (
            <div key={cat.slug} className="group relative">
              <Link
                href={`/category/${cat.slug}`}
                className="text-foreground hover:text-primary flex items-center gap-1 px-3 py-2.5 text-sm font-medium transition"
              >
                <span>{locale === "bn" ? cat.name_bn : cat.name_en}</span>
                {cat.children.length > 0 && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
              </Link>

              {cat.children.length > 0 && (
                <div className="border-border bg-surface-elevated invisible absolute top-full left-0 z-50 w-60 rounded-b-xl border p-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                  {cat.children.map((sub) => (
                    <Link
                      key={sub.slug}
                      href={`/category/${sub.slug}`}
                      className="text-foreground hover:bg-muted hover:text-primary block rounded-lg px-3 py-2 text-sm transition"
                    >
                      {locale === "bn" ? sub.name_bn : sub.name_en}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            href="/offers"
            className="text-accent ml-auto px-3 py-2.5 text-sm font-semibold hover:underline"
          >
            {t("offers")}
          </Link>
          <Link
            href="/blog"
            className="text-foreground hover:text-primary px-3 py-2.5 text-sm font-medium"
          >
            {t("blog")}
          </Link>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-border bg-surface-elevated border-t px-4 py-3 lg:hidden">
          <div className="mb-3 flex gap-2">
            <Link
              href="/pc-builder"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-accent flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold text-white"
            >
              <Cpu className="h-4 w-4" />
              {t("pcBuilder")}
            </Link>
            <Link
              href="/offers"
              onClick={() => setMobileMenuOpen(false)}
              className="border-border text-foreground flex flex-1 items-center justify-center rounded-lg border py-2 text-xs font-semibold"
            >
              {t("offers")}
            </Link>
          </div>
          <ul className="space-y-1">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/category/${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-foreground hover:bg-muted block rounded-lg px-3 py-2 text-sm font-medium"
                >
                  {locale === "bn" ? cat.name_bn : cat.name_en}
                </Link>
                {cat.children.length > 0 && (
                  <ul className="border-border ml-4 space-y-1 border-l pl-3">
                    {cat.children.map((sub) => (
                      <li key={sub.slug}>
                        <Link
                          href={`/category/${sub.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-muted-foreground hover:text-primary block py-1 text-xs"
                        >
                          {locale === "bn" ? sub.name_bn : sub.name_en}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
