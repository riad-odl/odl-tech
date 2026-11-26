import type { Database } from "@/types/database";
import { createAdminClient } from "@/lib/supabase/admin";
import { BD_LOCATIONS } from "./data/locations";
import { SEED_BANNERS, SEED_BLOG_POSTS, SEED_PAGES, SEED_STORES } from "./data/settings-and-cms";
import { SEED_BRANDS, SEED_CATEGORIES, SEED_PRODUCTS } from "./data/catalog";

async function seedLocations(supabase: ReturnType<typeof createAdminClient>) {
  console.log("Seeding divisions, districts, upazilas...");
  for (const div of BD_LOCATIONS) {
    const { data: divRow, error: divErr } = await supabase
      .from("divisions")
      .upsert(
        { name_en: div.name_en, name_bn: div.name_bn, slug: div.slug },
        { onConflict: "slug" }
      )
      .select("id")
      .single();
    if (divErr || !divRow) throw divErr;

    for (const dist of div.districts) {
      const { data: distRow, error: distErr } = await supabase
        .from("districts")
        .upsert(
          { division_id: divRow.id, name_en: dist.name_en, name_bn: dist.name_bn, slug: dist.slug },
          { onConflict: "division_id,slug" }
        )
        .select("id")
        .single();
      if (distErr || !distRow) throw distErr;

      for (const upa of dist.upazilas) {
        const { error: upaErr } = await supabase
          .from("upazilas")
          .upsert(
            { district_id: distRow.id, name_en: upa.name_en, name_bn: upa.name_bn, slug: upa.slug },
            { onConflict: "district_id,slug" }
          );
        if (upaErr) throw upaErr;
      }
    }
  }
}

async function seedSettingsAndCms(supabase: ReturnType<typeof createAdminClient>) {
  console.log("Seeding site_settings, stores, banners, blog_posts, pages...");
  await supabase.from("site_settings").upsert(
    {
      id: 1,
      site_name: process.env.NEXT_PUBLIC_SITE_NAME || "ODL Tech",
      hotline: process.env.NEXT_PUBLIC_HOTLINE || "09612-000111",
      support_email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@odltech.test",
    },
    { onConflict: "id" }
  );

  for (const store of SEED_STORES) {
    await supabase.from("stores").upsert(store, { onConflict: "slug" });
  }

  for (const banner of SEED_BANNERS) {
    const { data: existing } = await supabase
      .from("banners")
      .select("id")
      .eq("title_en", banner.title_en)
      .maybeSingle();
    if (!existing) {
      await supabase.from("banners").insert(banner);
    }
  }

  for (const post of SEED_BLOG_POSTS) {
    await supabase.from("blog_posts").upsert(post, { onConflict: "slug" });
  }

  for (const page of SEED_PAGES) {
    await supabase.from("pages").upsert(page, { onConflict: "slug" });
  }
}

async function seedCatalog(supabase: ReturnType<typeof createAdminClient>) {
  console.log("Seeding categories, brands, attributes, products...");
  const categoryMap = new Map<string, string>();

  // Parent categories first
  for (const cat of SEED_CATEGORIES.filter((c) => !c.parentSlug)) {
    const { data, error } = await supabase
      .from("categories")
      .upsert(
        {
          name_en: cat.name_en,
          name_bn: cat.name_bn,
          slug: cat.slug,
          icon: cat.icon,
          is_featured: cat.is_featured,
          sort_order: cat.sort_order,
        },
        { onConflict: "slug" }
      )
      .select("id")
      .single();
    if (error || !data) throw error;
    categoryMap.set(cat.slug, data.id);
  }

  // Child categories
  for (const cat of SEED_CATEGORIES.filter((c) => c.parentSlug)) {
    const parentId = cat.parentSlug ? (categoryMap.get(cat.parentSlug) ?? null) : null;
    const { data, error } = await supabase
      .from("categories")
      .upsert(
        {
          parent_id: parentId,
          name_en: cat.name_en,
          name_bn: cat.name_bn,
          slug: cat.slug,
          icon: cat.icon,
          is_featured: cat.is_featured,
          sort_order: cat.sort_order,
        },
        { onConflict: "slug" }
      )
      .select("id")
      .single();
    if (error || !data) throw error;
    categoryMap.set(cat.slug, data.id);
  }

  // Brands
  const brandMap = new Map<string, string>();
  for (const brand of SEED_BRANDS) {
    const { data, error } = await supabase
      .from("brands")
      .upsert(brand, { onConflict: "slug" })
      .select("id")
      .single();
    if (error || !data) throw error;
    brandMap.set(brand.name, data.id);
  }

  // Attribute definitions for filters
  const attrKeys = [
    { key: "Processor", label_en: "Processor", label_bn: "প্রসেসর" },
    { key: "RAM", label_en: "RAM", label_bn: "র‍্যাম" },
    { key: "Storage", label_en: "Storage", label_bn: "স্টোরেজ" },
    { key: "Display", label_en: "Display", label_bn: "ডিসপ্লে" },
    { key: "Socket", label_en: "Socket", label_bn: "সকেট" },
    { key: "DDR Type", label_en: "DDR Type", label_bn: "ডিডিআর টাইপ" },
    { key: "Form Factor", label_en: "Form Factor", label_bn: "ফর্ম ফ্যাক্টর" },
    { key: "Wattage", label_en: "Wattage", label_bn: "ওয়াটেজ" },
    { key: "Efficiency", label_en: "Efficiency", label_bn: "এফিসিয়েন্সি" },
    { key: "Size", label_en: "Screen Size", label_bn: "স্ক্রিন সাইজ" },
    { key: "Resolution", label_en: "Resolution", label_bn: "রেজোলিউশন" },
    { key: "Refresh Rate", label_en: "Refresh Rate", label_bn: "রিফ্রেশ রেট" },
    { key: "Panel", label_en: "Panel Type", label_bn: "প্যানেল টাইপ" },
  ];
  for (const attr of attrKeys) {
    await supabase
      .from("attribute_definitions")
      .upsert(
        { key: attr.key, label_en: attr.label_en, label_bn: attr.label_bn, data_type: "select" },
        { onConflict: "key" }
      );
  }

  const seededProductIds: string[] = [];

  for (const p of SEED_PRODUCTS) {
    const categoryId = categoryMap.get(p.category);
    const brandId = brandMap.get(p.brand);
    if (!categoryId || !brandId) continue;

    const { data: prodRow, error: prodErr } = await supabase
      .from("products")
      .upsert(
        {
          category_id: categoryId,
          brand_id: brandId,
          name: p.name,
          slug: p.slug,
          sku: p.sku,
          short_description_en: p.short_description_en,
          short_description_bn: p.short_description_bn,
          description_en: p.short_description_en,
          description_bn: p.short_description_bn,
          regular_price: p.regular_price,
          price: p.price,
          status: p.status,
          warranty: p.warranty,
          key_features: p.key_features,
          is_featured: Boolean(p.is_featured),
          is_new_arrival: Boolean(p.is_new_arrival),
          is_best_seller: Boolean(p.is_best_seller),
          is_active: true,
        },
        { onConflict: "slug" }
      )
      .select("id")
      .single();

    if (prodErr || !prodRow) throw prodErr;
    seededProductIds.push(prodRow.id);

    // Inventory
    await supabase.from("inventory").upsert(
      {
        product_id: prodRow.id,
        stock_qty: p.stock_qty,
        low_stock_threshold: 5,
      },
      { onConflict: "product_id" }
    );

    // Primary image (picsum deterministic seed)
    const { data: existingImgs } = await supabase
      .from("product_images")
      .select("id")
      .eq("product_id", prodRow.id);
    if (!existingImgs || existingImgs.length === 0) {
      await supabase.from("product_images").insert([
        {
          product_id: prodRow.id,
          url: `https://picsum.photos/seed/${p.slug}/800/800`,
          alt_text: p.name,
          is_primary: true,
          sort_order: 0,
        },
        {
          product_id: prodRow.id,
          url: `https://picsum.photos/seed/${p.slug}-2/800/800`,
          alt_text: `${p.name} side view`,
          is_primary: false,
          sort_order: 1,
        },
      ]);
    }

    // Specs
    let sortIdx = 0;
    for (const [specKey, specVal] of Object.entries(p.specs)) {
      await supabase.from("product_specs").upsert(
        {
          product_id: prodRow.id,
          spec_group: "Specifications",
          spec_key: specKey,
          spec_value: specVal,
          sort_order: sortIdx++,
        },
        { onConflict: "product_id,spec_key" }
      );
    }

    // Variants
    if (p.variants) {
      for (const v of p.variants) {
        await supabase.from("product_variants").upsert(
          {
            product_id: prodRow.id,
            sku: v.sku,
            title: v.title,
            attributes: v.attributes,
            price_delta: v.price_delta,
            stock_qty: v.stock_qty,
            is_active: true,
          },
          { onConflict: "sku" }
        );
      }
    }
  }

  return seededProductIds;
}

async function seedPromotionsAndCommunity(
  supabase: ReturnType<typeof createAdminClient>,
  productIds: string[]
) {
  console.log("Seeding coupons, flash sale, reviews, Q&A...");
  const coupons: Database["public"]["Tables"]["coupons"]["Insert"][] = [
    {
      code: "ODL500",
      description_en: "৳500 off on orders above ৳10,000",
      description_bn: "১০,০০০ টাকার বেশি অর্ডারে ৫০০ টাকা ছাড়",
      discount_type: "fixed",
      discount_value: 500,
      min_order_amount: 10000,
      is_active: true,
    },
    {
      code: "TECH10",
      description_en: "10% off up to ৳2,000 on orders above ৳15,000",
      description_bn: "১৫,০০০ টাকার বেশি অর্ডারে ১০% ছাড় (সর্বোচ্চ ২,০০০ টাকা)",
      discount_type: "percentage",
      discount_value: 10,
      min_order_amount: 15000,
      max_discount_amount: 2000,
      is_active: true,
    },
    {
      code: "PCBUILD1000",
      description_en: "৳1,000 off on custom PC builds above ৳50,000",
      description_bn: "৫০,০০০ টাকার বেশি পিসি বিল্ডে ১,০০০ টাকা ছাড়",
      discount_type: "fixed",
      discount_value: 1000,
      min_order_amount: 50000,
      is_active: true,
    },
  ];
  for (const c of coupons) {
    await supabase.from("coupons").upsert(c, { onConflict: "code" });
  }

  // 1 Flash Sale
  const now = new Date();
  const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const { data: flashSale } = await supabase
    .from("flash_sales")
    .upsert(
      {
        title_en: "Dhaka Tech Mega Flash Sale",
        title_bn: "ঢাকা টেক মেগা ফ্ল্যাশ সেল",
        slug: "dhaka-tech-mega-flash-sale",
        starts_at: now.toISOString(),
        ends_at: in7Days.toISOString(),
        is_active: true,
      },
      { onConflict: "slug" }
    )
    .select("id")
    .single();

  if (flashSale && productIds.length >= 6) {
    for (let i = 0; i < 6; i++) {
      const pid = productIds[i];
      const { data: prod } = await supabase.from("products").select("price").eq("id", pid).single();
      if (prod) {
        await supabase.from("flash_sale_items").upsert(
          {
            flash_sale_id: flashSale.id,
            product_id: pid,
            sale_price: Math.round(prod.price * 0.9),
            stock_limit: 10,
          },
          { onConflict: "flash_sale_id,product_id" }
        );
      }
    }
  }

  // 8 Reviews
  const { count: reviewCount } = await supabase
    .from("reviews")
    .select("*", { count: "exact", head: true });
  if ((reviewCount ?? 0) === 0 && productIds.length >= 4) {
    const sampleReviews = [
      {
        product_id: productIds[0],
        author_name: "Tanvir Ahmed",
        rating: 5,
        title: "Great for university & coding",
        comment: "Battery easily lasts 8 hours and the keyboard feels solid.",
        is_verified_purchase: true,
        is_approved: true,
      },
      {
        product_id: productIds[0],
        author_name: "Nusrat Jahan",
        rating: 5,
        title: "Fast Dhaka delivery",
        comment: "Ordered in the morning and received at Dhanmondi by evening.",
        is_verified_purchase: true,
        is_approved: true,
      },
      {
        product_id: productIds[1],
        author_name: "Mahmudul Hasan",
        rating: 4,
        title: "Solid office machine",
        comment: "Numpad is super helpful for accounting work.",
        is_verified_purchase: true,
        is_approved: true,
      },
      {
        product_id: productIds[2],
        author_name: "Rafiqul Islam",
        rating: 5,
        title: "Runs Cyberpunk smoothly",
        comment: "Thermals stay under 76C even in Dhaka summer.",
        is_verified_purchase: true,
        is_approved: true,
      },
      {
        product_id: productIds[3],
        author_name: "Sadia Afrin",
        rating: 4,
        title: "Best budget laptop",
        comment: "Boots in 8 seconds. Value for money.",
        is_verified_purchase: true,
        is_approved: true,
      },
      {
        product_id: productIds[4],
        author_name: "Farhan Sadik",
        rating: 5,
        title: "OLED screen is gorgeous",
        comment: "Color accuracy out of the box is amazing for DaVinci Resolve.",
        is_verified_purchase: true,
        is_approved: true,
      },
      {
        product_id: productIds[6],
        author_name: "Mehedi Hassan",
        rating: 5,
        title: "Handy 2-in-1",
        comment: "Touchscreen works smoothly for PDF annotations.",
        is_verified_purchase: false,
        is_approved: true,
      },
      {
        product_id: productIds[7],
        author_name: "Kamrul Islam",
        rating: 4,
        title: "Reliable corporate laptop",
        comment: "Bought 5 units for our Banani office.",
        is_verified_purchase: true,
        is_approved: true,
      },
    ];
    await supabase.from("reviews").insert(sampleReviews);
  }

  // 6 Q&A
  const { count: qaCount } = await supabase
    .from("questions_answers")
    .select("*", { count: "exact", head: true });
  if ((qaCount ?? 0) === 0 && productIds.length >= 3) {
    const sampleQa = [
      {
        product_id: productIds[0],
        asker_name: "Tariq",
        question: "Is the RAM upgradable to 32GB?",
        answer: "Yes, one SO-DIMM slot is accessible and supports up to 32GB DDR4.",
        answered_at: now.toISOString(),
        is_published: true,
      },
      {
        product_id: productIds[0],
        asker_name: "Rashed",
        question: "Does it support Type-C PD charging?",
        answer: "Yes, it supports 65W USB-C Power Delivery charging.",
        answered_at: now.toISOString(),
        is_published: true,
      },
      {
        product_id: productIds[1],
        asker_name: "Mim",
        question: "Is Windows 11 pre-installed?",
        answer:
          "It comes with FreeDOS; genuine Windows 11 installation is available at our showrooms.",
        answered_at: now.toISOString(),
        is_published: true,
      },
      {
        product_id: productIds[2],
        asker_name: "Shakib",
        question: "Can I avail 0% EMI with City Bank?",
        answer: "Yes, 3 to 12 months 0% EMI is available on eligible cards.",
        answered_at: now.toISOString(),
        is_published: true,
      },
      {
        product_id: productIds[3],
        asker_name: "Arif",
        question: "Can I pick this up from Chattogram showroom?",
        answer: "Yes, select Store Pickup > Chattogram GEC Branch at checkout.",
        answered_at: now.toISOString(),
        is_published: true,
      },
      {
        product_id: productIds[4],
        asker_name: "Zarin",
        question: "What is the warranty coverage?",
        answer: "2 Years official brand warranty covering parts and service.",
        answered_at: now.toISOString(),
        is_published: true,
      },
    ];
    await supabase.from("questions_answers").insert(sampleQa);
  }
}

async function seedAdminUser(supabase: ReturnType<typeof createAdminClient>) {
  const email = process.env.SEED_ADMIN_EMAIL || "admin@odltech.test";
  const password = process.env.SEED_ADMIN_PASSWORD || "ChangeMe!OdlTech2026";

  console.log(`Ensuring super_admin user (${email})...`);
  const { data: usersData } = await supabase.auth.admin.listUsers();
  const existing = usersData?.users.find((u) => u.email === email);

  let userId = existing?.id;
  if (!existing) {
    const { data: created, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: "ODL Tech Super Admin", role: "super_admin" },
      app_metadata: { role: "super_admin" },
    });
    if (error) throw error;
    userId = created.user.id;
  }

  if (userId) {
    await supabase.from("profiles").upsert(
      {
        id: userId,
        email,
        full_name: "ODL Tech Super Admin",
        role: "super_admin",
      },
      { onConflict: "id" }
    );
  }
}

async function main() {
  const supabase = createAdminClient();
  await seedLocations(supabase);
  await seedSettingsAndCms(supabase);
  const productIds = await seedCatalog(supabase);
  await seedPromotionsAndCommunity(supabase, productIds);
  await seedAdminUser(supabase);
  console.log("✅ ODL Tech database seeded successfully!");
}

main().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
