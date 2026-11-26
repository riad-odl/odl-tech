import { createClient } from "@/lib/supabase/server";
import { SEED_BRANDS, SEED_CATEGORIES, SEED_PRODUCTS } from "@/scripts/seed/data/catalog";
import { SEED_BANNERS, SEED_STORES } from "@/scripts/seed/data/settings-and-cms";

export interface CategoryTreeNode {
  id: string;
  slug: string;
  name_en: string;
  name_bn: string;
  icon: string | null;
  is_featured: boolean;
  children: CategoryTreeNode[];
}

export interface ProductCardData {
  id: string;
  slug: string;
  name: string;
  sku: string;
  price: number;
  regular_price: number;
  status: "in_stock" | "out_of_stock" | "upcoming";
  warranty: string;
  image_url: string;
  category_slug: string;
  category_name_en: string;
  category_name_bn: string;
  brand_name: string;
  brand_slug: string;
  key_features: string[];
  specs: Record<string, string>;
  rating_avg: number;
  review_count: number;
  is_featured: boolean;
  is_new_arrival: boolean;
  is_best_seller: boolean;
}

export interface BannerData {
  id: string;
  title_en: string;
  title_bn: string;
  subtitle_en: string | null;
  subtitle_bn: string | null;
  cta_text_en: string | null;
  cta_text_bn: string | null;
  cta_url: string | null;
  image_url: string;
  placement: "hero" | "promo_top" | "promo_mid" | "promo_bottom";
}

export interface StoreData {
  id: string;
  name_en: string;
  name_bn: string;
  slug: string;
  city: string;
  address_en: string;
  address_bn: string;
  phone: string;
  hours_en: string;
  hours_bn: string;
  map_url: string | null;
}

function hasSupabaseEnv(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(url && key && !url.includes("your-project"));
}

function getFallbackProducts(): ProductCardData[] {
  const catMap = new Map(SEED_CATEGORIES.map((c) => [c.slug, c]));
  return SEED_PRODUCTS.map((p, idx) => {
    const cat = catMap.get(p.category);
    return {
      id: `seed-${p.slug}`,
      slug: p.slug,
      name: p.name,
      sku: p.sku,
      price: p.price,
      regular_price: p.regular_price,
      status: p.status,
      warranty: p.warranty,
      image_url: `https://picsum.photos/seed/${p.slug}/600/600`,
      category_slug: p.category,
      category_name_en: cat?.name_en ?? p.category,
      category_name_bn: cat?.name_bn ?? p.category,
      brand_name: p.brand,
      brand_slug: p.brand.toLowerCase(),
      key_features: p.key_features,
      specs: p.specs,
      rating_avg: idx % 3 === 0 ? 4.9 : 4.6,
      review_count: (idx % 5) + 1,
      is_featured: Boolean(p.is_featured),
      is_new_arrival: Boolean(p.is_new_arrival),
      is_best_seller: Boolean(p.is_best_seller),
    };
  });
}

export async function getCategoryTree(): Promise<CategoryTreeNode[]> {
  if (hasSupabaseEnv()) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("categories")
        .select("id, parent_id, slug, name_en, name_bn, icon, is_featured, sort_order")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (data && data.length > 0) {
        const map = new Map<string, CategoryTreeNode>();
        for (const row of data) {
          map.set(row.id, {
            id: row.id,
            slug: row.slug,
            name_en: row.name_en,
            name_bn: row.name_bn,
            icon: row.icon,
            is_featured: row.is_featured,
            children: [],
          });
        }
        const roots: CategoryTreeNode[] = [];
        for (const row of data) {
          const node = map.get(row.id)!;
          if (row.parent_id && map.has(row.parent_id)) {
            map.get(row.parent_id)!.children.push(node);
          } else {
            roots.push(node);
          }
        }
        return roots;
      }
    } catch {
      // Fallback to seeded categories
    }
  }

  const roots: CategoryTreeNode[] = [];
  const slugMap = new Map<string, CategoryTreeNode>();
  for (const c of SEED_CATEGORIES) {
    const node: CategoryTreeNode = {
      id: `cat-${c.slug}`,
      slug: c.slug,
      name_en: c.name_en,
      name_bn: c.name_bn,
      icon: c.icon,
      is_featured: c.is_featured,
      children: [],
    };
    slugMap.set(c.slug, node);
  }
  for (const c of SEED_CATEGORIES) {
    const node = slugMap.get(c.slug)!;
    if (c.parentSlug && slugMap.has(c.parentSlug)) {
      slugMap.get(c.parentSlug)!.children.push(node);
    } else {
      roots.push(node);
    }
  }
  return roots;
}

export async function getHomePageData() {
  const allProducts = await getAllCatalogProducts();
  let banners: BannerData[] = SEED_BANNERS.map((b, i) => ({
    id: `banner-${i}`,
    title_en: b.title_en,
    title_bn: b.title_bn,
    subtitle_en: b.subtitle_en ?? null,
    subtitle_bn: b.subtitle_bn ?? null,
    cta_text_en: b.cta_text_en ?? "Shop Now",
    cta_text_bn: b.cta_text_bn ?? "এখনই কিনুন",
    cta_url: b.cta_url ?? "/products",
    image_url: b.image_url,
    placement: b.placement ?? "hero",
  }));

  let flashSaleEnd = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();
  const flashSaleProducts = allProducts.filter((p) => p.regular_price > p.price).slice(0, 6);

  if (hasSupabaseEnv()) {
    try {
      const supabase = await createClient();
      const [{ data: dbBanners }, { data: dbFlash }] = await Promise.all([
        supabase.from("banners").select("*").eq("is_active", true).order("sort_order"),
        supabase
          .from("flash_sales")
          .select("ends_at")
          .eq("is_active", true)
          .order("ends_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
      ]);
      if (dbBanners && dbBanners.length > 0) {
        banners = dbBanners as BannerData[];
      }
      if (dbFlash?.ends_at) {
        flashSaleEnd = dbFlash.ends_at;
      }
    } catch {
      // keep fallback
    }
  }

  return {
    banners,
    flashSaleEnd,
    flashSaleProducts,
    featuredProducts: allProducts.filter((p) => p.is_featured).slice(0, 8),
    newArrivals: allProducts.filter((p) => p.is_new_arrival).slice(0, 8),
    bestSellers: allProducts.filter((p) => p.is_best_seller).slice(0, 8),
    brands: SEED_BRANDS,
  };
}

export async function getAllCatalogProducts(): Promise<ProductCardData[]> {
  if (hasSupabaseEnv()) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("products")
        .select(
          `
          id, slug, name, sku, price, regular_price, status, warranty, key_features,
          rating_avg, review_count, is_featured, is_new_arrival, is_best_seller,
          categories(slug, name_en, name_bn),
          brands(name, slug),
          product_images(url, is_primary, sort_order),
          product_specs(spec_key, spec_value)
        `
        )
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (data && data.length > 0) {
        return data.map((row: Record<string, unknown>) => {
          const cat = row.categories as { slug: string; name_en: string; name_bn: string } | null;
          const brand = row.brands as { name: string; slug: string } | null;
          const imgs =
            (row.product_images as { url: string; is_primary: boolean; sort_order: number }[]) ??
            [];
          const primaryImg =
            imgs.find((i) => i.is_primary)?.url ??
            imgs[0]?.url ??
            `https://picsum.photos/seed/${row.slug}/600/600`;
          const specsArr = (row.product_specs as { spec_key: string; spec_value: string }[]) ?? [];
          const specs: Record<string, string> = {};
          for (const s of specsArr) specs[s.spec_key] = s.spec_value;

          return {
            id: String(row.id),
            slug: String(row.slug),
            name: String(row.name),
            sku: String(row.sku),
            price: Number(row.price),
            regular_price: Number(row.regular_price),
            status: row.status as "in_stock" | "out_of_stock" | "upcoming",
            warranty: String(row.warranty ?? "1 Year"),
            image_url: primaryImg,
            category_slug: cat?.slug ?? "accessories",
            category_name_en: cat?.name_en ?? "Tech",
            category_name_bn: cat?.name_bn ?? "টেক",
            brand_name: brand?.name ?? "ODL",
            brand_slug: brand?.slug ?? "odl",
            key_features: Array.isArray(row.key_features) ? (row.key_features as string[]) : [],
            specs,
            rating_avg: Number(row.rating_avg ?? 0),
            review_count: Number(row.review_count ?? 0),
            is_featured: Boolean(row.is_featured),
            is_new_arrival: Boolean(row.is_new_arrival),
            is_best_seller: Boolean(row.is_best_seller),
          };
        });
      }
    } catch {
      // fallback
    }
  }
  return getFallbackProducts();
}

export async function getStoresList(): Promise<StoreData[]> {
  if (hasSupabaseEnv()) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("stores")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });
      if (data && data.length > 0) return data as StoreData[];
    } catch {
      // fallback
    }
  }
  return SEED_STORES.map((s, idx) => ({
    id: `store-${idx}`,
    ...s,
  }));
}
