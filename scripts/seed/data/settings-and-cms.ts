export const SEED_STORES = [
  {
    name_en: "ODL Tech — Dhanmondi Flagship",
    name_bn: "ওডিএল টেক — ধানমন্ডি ফ্ল্যাগশিপ",
    slug: "dhaka-dhanmondi",
    city: "Dhaka",
    address_en: "Level 3, Crescent Plaza, House 14, Road 6, Dhanmondi, Dhaka 1205",
    address_bn: "লেভেল ৩, ক্রিসেন্ট প্লাজা, বাড়ি ১৪, রোড ৬, ধানমন্ডি, ঢাকা ১২০৫",
    phone: "09612-000111",
    email: "dhanmondi@odltech.test",
    hours_en: "Sat - Thu: 10:00 AM - 8:30 PM (Closed Fri)",
    hours_bn: "শনি - বৃহস্পতি: সকাল ১০:০০ - রাত ৮:৩০ (শুক্রবার বন্ধ)",
    latitude: 23.7461,
    longitude: 90.3742,
    map_url: "https://maps.google.com/?q=23.7461,90.3742",
    is_pickup_available: true,
    is_active: true,
    sort_order: 1,
  },
  {
    name_en: "ODL Tech — Banani Experience Zone",
    name_bn: "ওডিএল টেক — বনানী এক্সপেরিয়েন্স জোন",
    slug: "dhaka-banani",
    city: "Dhaka",
    address_en: "Ground Floor, Horizon Tower, Road 11, Block F, Banani, Dhaka 1213",
    address_bn: "নিচতলা, হরাইজন টাওয়ার, রোড ১১, ব্লক এফ, বনানী, ঢাকা ১২১৩",
    phone: "09612-000112",
    email: "banani@odltech.test",
    hours_en: "Sun - Fri: 10:30 AM - 8:30 PM (Closed Sat)",
    hours_bn: "রবি - শুক্র: সকাল ১০:৩০ - রাত ৮:৩০ (শনিবার বন্ধ)",
    latitude: 23.7937,
    longitude: 90.4066,
    map_url: "https://maps.google.com/?q=23.7937,90.4066",
    is_pickup_available: true,
    is_active: true,
    sort_order: 2,
  },
  {
    name_en: "ODL Tech — Chattogram GEC Branch",
    name_bn: "ওডিএল টেক — চট্টগ্রাম জিইসি শাখা",
    slug: "chattogram-gec",
    city: "Chattogram",
    address_en: "2nd Floor, Bayview Arcade, CDA Avenue, GEC Circle, Chattogram 4000",
    address_bn: "২য় তলা, বেভিউ আর্কেড, সিডিএ এভিনিউ, জিইসি সার্কেল, চট্টগ্রাম ৪০০০",
    phone: "09612-000113",
    email: "chattogram@odltech.test",
    hours_en: "Sat - Thu: 10:00 AM - 8:00 PM (Closed Fri)",
    hours_bn: "শনি - বৃহস্পতি: সকাল ১০:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)",
    latitude: 22.3591,
    longitude: 91.8215,
    map_url: "https://maps.google.com/?q=22.3591,91.8215",
    is_pickup_available: true,
    is_active: true,
    sort_order: 3,
  },
  {
    name_en: "ODL Tech — Sylhet Zindabazar Hub",
    name_bn: "ওডিএল টেক — সিলেট জিন্দাবাজার হাব",
    slug: "sylhet-zindabazar",
    city: "Sylhet",
    address_en: "Shop 204, Surma Trade Center, Zindabazar, Sylhet 3100",
    address_bn: "দোকান ২০৪, সুরমা ট্রেড সেন্টার, জিন্দাবাজার, সিলেট ৩১০০",
    phone: "09612-000114",
    email: "sylhet@odltech.test",
    hours_en: "Sat - Thu: 10:00 AM - 8:00 PM (Closed Fri)",
    hours_bn: "শনি - বৃহস্পতি: সকাল ১০:০০ - রাত ৮:০০ (শুক্রবার বন্ধ)",
    latitude: 24.8949,
    longitude: 91.8687,
    map_url: "https://maps.google.com/?q=24.8949,91.8687",
    is_pickup_available: true,
    is_active: true,
    sort_order: 4,
  },
];

import type { Database } from "@/types/database";

export const SEED_BANNERS: Database["public"]["Tables"]["banners"]["Insert"][] = [
  {
    title_en: "Build Your Dream Rig with Smart Compatibility",
    title_bn: "স্মার্ট কম্প্যাটিবিলিটি সহ আপনার স্বপ্নের পিসি তৈরি করুন",
    subtitle_en:
      "Pick CPU, Motherboard, RAM, and PSU with live wattage & socket verification. Free assembly on full builds.",
    subtitle_bn:
      "লাইভ ওয়াটেজ ও সকেট যাচাই করে সিপিইউ, মাদারবোর্ড, র‍্যাম ও পিএসইউ বেছে নিন। সম্পূর্ণ বিল্ডে ফ্রি অ্যাসেম্বলি।",
    cta_text_en: "Launch PC Builder",
    cta_text_bn: "পিসি বিল্ডার খুলুন",
    cta_url: "/pc-builder",
    image_url: "https://picsum.photos/seed/odl-hero-1/1200/480",
    placement: "hero",
    sort_order: 1,
    is_active: true,
  },
  {
    title_en: "Nexora & Voltix Laptops — 0% EMI up to 12 Months",
    title_bn: "নেক্সোরা ও ভোল্টিক্স ল্যাপটপ — ১২ মাস পর্যন্ত ০% ইএমআই",
    subtitle_en:
      "Same-day delivery inside Dhaka and express courier nationwide. Official warranty included.",
    subtitle_bn: "ঢাকার ভেতরে একই দিনে ডেলিভারি এবং সারাদেশে এক্সপ্রেস কুরিয়ার। অফিসিয়াল ওয়ারেন্টি সহ।",
    cta_text_en: "Shop Laptops",
    cta_text_bn: "ল্যাপটপ দেখুন",
    cta_url: "/category/laptop",
    image_url: "https://picsum.photos/seed/odl-hero-2/1200/480",
    placement: "hero",
    sort_order: 2,
    is_active: true,
  },
  {
    title_en: "Pay Effortlessly with bKash & Cash on Delivery",
    title_bn: "বিকাশ ও ক্যাশ অন ডেলিভারিতে সহজ পেমেন্ট",
    subtitle_en: "Earn ODL Loyalty Points on every delivered order and redeem at checkout.",
    subtitle_bn: "প্রতিটি ডেলিভারড অর্ডারে লয়্যালটি পয়েন্ট অর্জন করুন এবং চেকআউটে ব্যবহার করুন।",
    cta_text_en: "Explore Offers",
    cta_text_bn: "অফার দেখুন",
    cta_url: "/offers",
    image_url: "https://picsum.photos/seed/odl-promo-1/800/320",
    placement: "promo_mid",
    sort_order: 3,
    is_active: true,
  },
  {
    title_en: "Corporate & Bulk IT Procurement",
    title_bn: "কর্পোরেট ও বাল্ক আইটি প্রকিউরমেন্ট",
    subtitle_en:
      "Need 10+ workstations or office networking gear? Request a custom B2B quote today.",
    subtitle_bn: "১০+ ওয়ার্কস্টেশন বা অফিস নেটওয়ার্কিং দরকার? আজই কাস্টম কোটেশন অনুরোধ করুন।",
    cta_text_en: "Request a Quote",
    cta_text_bn: "কোটেশন চান",
    cta_url: "/quote",
    image_url: "https://picsum.photos/seed/odl-promo-2/800/320",
    placement: "promo_bottom",
    sort_order: 4,
    is_active: true,
  },
];

export const SEED_BLOG_POSTS = [
  {
    title_en: "How to Choose the Right Laptop in Bangladesh (2026 Buyer's Guide)",
    title_bn: "বাংলাদেশে সঠিক ল্যাপটপ কীভাবে বেছে নেবেন (২০২৬ ক্রেতা গাইড)",
    slug: "how-to-choose-a-laptop-bangladesh",
    excerpt_en:
      "Compare processors, RAM, NVMe storage, and display panels so you get maximum value for your BDT budget.",
    excerpt_bn:
      "আপনার বাজেটের মধ্যে সেরা মান পেতে প্রসেসর, র‍্যাম, এনভিএমই স্টোরেজ এবং ডিসপ্লে প্যানেল তুলনা করুন।",
    content_en: `Buying a laptop in Bangladesh requires balancing performance, battery life, and after-sales warranty. Start by defining your primary workload: university coursework, software engineering, video editing, or gaming.\n\nFor everyday productivity and coding, 16GB DDR4/DDR5 RAM paired with a 512GB NVMe SSD ensures smooth multitasking. Look for an IPS FHD display with at least 300 nits brightness if you work in bright cafes or classrooms.\n\nAlways verify official warranty coverage and local service center availability before ordering. At ODL Tech, every laptop includes transparent warranty terms and optional 0% EMI.`,
    content_bn: `বাংলাদেশে ল্যাপটপ কেনার সময় পারফরম্যান্স, ব্যাটারি ব্যাকআপ এবং বিক্রয়োত্তর ওয়ারেন্টির মধ্যে ভারসাম্য রাখা জরুরি। প্রথমে আপনার মূল কাজের ধরন ঠিক করুন—পড়াশোনা, সফটওয়্যার ডেভেলপমেন্ট, ভিডিও এডিটিং নাকি গেমিং।\n\nদৈনন্দিন কাজ ও কোডিংয়ের জন্য ১৬ জিবি র‍্যাম ও ৫১২ জিবি এনভিএমই এসএসডি সেরা সমন্বয়। উজ্জ্বল আলোতে কাজের জন্য অন্তত আইপিএস এফএইচডি ডিসপ্লে বেছে নিন।\n\nওডিএল টেক-এ প্রতিটি ল্যাপটপে থাকছে অফিসিয়াল ওয়ারেন্টি এবং ০% ইএমআই সুবিধা।`,
    cover_image_url: "https://picsum.photos/seed/odl-blog-1/900/500",
    category: "Buying Guides",
    tags: ["laptop", "buyers-guide", "bangladesh"],
    is_published: true,
    published_at: "2026-10-15T10:00:00Z",
  },
  {
    title_en: "Budget Gaming PC Build Under ৳75,000: Smart Component Pairing",
    title_bn: "৭৫,০০০ টাকার নিচে বাজেট গেমিং পিসি বিল্ড: স্মার্ট পার্টস বাছাই",
    slug: "budget-gaming-pc-build-guide",
    excerpt_en:
      "How to pair an AM4 or LGA1700 processor with a reliable 80+ Bronze PSU and 1080p GPU without bottlenecks.",
    excerpt_bn:
      "বটলনেক ছাড়াই কীভাবে এএম৪ বা এলজিএ১৭০০ প্রসেসরের সাথে নির্ভরযোগ্য পিএসইউ ও ১০৮০পি জিপিইউ মেলাবেন।",
    content_en: `Building a 1080p gaming rig in Bangladesh under ৳75,000 is very achievable when you prioritize GPU and power supply quality. Never compromise on your PSU—choose at least a 550W 80+ Bronze unit.\n\nUse the ODL Tech PC Builder to automatically check socket compatibility (AM4 vs LGA1700), DDR4 vs DDR5 memory support, and total estimated wattage before you add parts to your cart.`,
    content_bn: `৭৫,০০০ টাকার মধ্যে ১০৮০পি গেমিং পিসি তৈরি করতে জিপিইউ ও পাওয়ার সাপ্লাইকে অগ্রাধিকার দিন। অন্তত ৫৫০ ওয়াট ৮০+ ব্রোঞ্জ পিএসইউ ব্যবহার করুন।\n\nকার্টে যোগ করার আগে সকেট ও র‍্যাম কম্প্যাটিবিলিটি যাচাই করতে ওডিএল টেক পিসি বিল্ডার ব্যবহার করুন।`,
    cover_image_url: "https://picsum.photos/seed/odl-blog-2/900/500",
    category: "PC Building",
    tags: ["pc-builder", "gaming", "budget"],
    is_published: true,
    published_at: "2026-10-22T10:00:00Z",
  },
  {
    title_en: "IPS vs VA vs OLED Monitors: Which Panel Suits Your Desk?",
    title_bn: "আইপিএস বনাম ভিএ বনাম ওলেড মনিটর: কোন প্যানেল আপনার জন্য সেরা?",
    slug: "ips-vs-va-vs-oled-monitors",
    excerpt_en:
      "Understand color accuracy, contrast ratios, and refresh rates before upgrading your workstation or gaming monitor.",
    excerpt_bn:
      "ওয়ার্কস্টেশন বা গেমিং মনিটর আপগ্রেড করার আগে কালার অ্যাকুরেসি, কনট্রাস্ট এবং রিফ্রেশ রেট সম্পর্কে জানুন।",
    content_en: `Choosing a monitor comes down to panel technology. IPS panels offer wide viewing angles and accurate colors for designers and developers. VA panels deliver deep contrast for movies, while 165Hz+ refresh rates give competitive gamers silky-smooth motion.`,
    content_bn: `ডিজাইনার ও ডেভেলপারদের জন্য আইপিএস প্যানেল চমৎকার কালার ও ভিউইং অ্যাঙ্গেল দেয়। ভিএ প্যানেলে কনট্রাস্ট বেশি এবং ১৬৫ হার্জ+ রিফ্রেশ রেট গেমারদের জন্য আদর্শ।`,
    cover_image_url: "https://picsum.photos/seed/odl-blog-3/900/500",
    category: "Monitors",
    tags: ["monitor", "ips", "display"],
    is_published: true,
    published_at: "2026-11-01T10:00:00Z",
  },
  {
    title_en: "Wi-Fi 6 Routers Explained: Fixing Dead Zones in Concrete Apartments",
    title_bn: "ওয়াই-ফাই ৬ রাউটার: কংক্রিটের ফ্ল্যাটে নেটওয়ার্ক দুর্বলতা দূর করার উপায়",
    slug: "wifi-6-routers-concrete-apartments",
    excerpt_en:
      "Thick brick walls in Dhaka apartments attenuate 5GHz signals. Learn how OFDMA and mesh nodes keep speeds fast.",
    excerpt_bn:
      "ঢাকার ফ্ল্যাটের দেয়াল ৫ গিগাহার্জ সিগন্যাল কমিয়ে দেয়। ওএফডিএমএ ও মেশ রাউটার কীভাবে গতি ধরে রাখে জানুন।",
    content_en: `Brick and reinforced concrete walls common in Bangladeshi apartments can cut 5GHz Wi-Fi range in half. Upgrading to a dual-band Wi-Fi 6 router or placing a secondary mesh node in the hallway dramatically improves latency for work calls and gaming.`,
    content_bn: `বাংলাদেশের ফ্ল্যাটের ইট-কংক্রিটের দেয়াল ওয়াই-ফাই সিগন্যাল দুর্বল করে। ডুয়াল-ব্যান্ড ওয়াই-ফাই ৬ রাউটার বা মেশ সিস্টেম ব্যবহার করলে প্রতিটি রুমে স্থিতিশীল গতি পাওয়া যায়।`,
    cover_image_url: "https://picsum.photos/seed/odl-blog-4/900/500",
    category: "Networking",
    tags: ["router", "wifi6", "networking"],
    is_published: true,
    published_at: "2026-11-08T10:00:00Z",
  },
  {
    title_en: "NVMe Gen4 vs SATA SSD: Real-World Speed Differences",
    title_bn: "এনভিএমই জেন৪ বনাম সাটা এসএসডি: বাস্তব গতির পার্থক্য",
    slug: "nvme-gen4-vs-sata-ssd",
    excerpt_en:
      "When does a 7000MB/s Gen4 SSD actually matter, and when is a reliable Gen3 or SATA drive enough?",
    excerpt_bn:
      "কখন ৭০০০ এমবি/সেকেন্ড জেন৪ এসএসডি প্রয়োজন এবং কখন জেন৩ বা সাটা ড্রাইভই যথেষ্ট তা জানুন।",
    content_en: `For OS boot times and casual apps, any NVMe SSD feels instantaneous. However, 4K video scrubbing, large Docker builds, and DirectStorage games benefit noticeably from PCIe Gen4 speeds.`,
    content_bn: `সাধারণ ব্যবহারে যেকোনো এনভিএমই এসএসডি দ্রুত কাজ করে, তবে ৪কে ভিডিও এডিটিং ও বড় প্রজেক্ট বিল্ডে পিসিআইই জেন৪ উল্লেখযোগ্য সুবিধা দেয়।`,
    cover_image_url: "https://picsum.photos/seed/odl-blog-5/900/500",
    category: "Storage",
    tags: ["ssd", "nvme", "storage"],
    is_published: true,
    published_at: "2026-11-15T10:00:00Z",
  },
];

export const SEED_PAGES = [
  {
    slug: "about",
    title_en: "About ODL Tech",
    title_bn: "ওডিএল টেক সম্পর্কে",
    content_en:
      "ODL Tech is a modern Bangladeshi computers and electronics retailer committed to genuine products, transparent BDT pricing, smart PC building tools, and responsive nationwide delivery.",
    content_bn:
      "ওডিএল টেক বাংলাদেশের একটি আধুনিক কম্পিউটার ও ইলেকট্রনিক্স রিটেইলার, যা আসল পণ্য, স্বচ্ছ মূল্য এবং দ্রুত ডেলিভারি নিশ্চিত করে।",
    is_published: true,
  },
  {
    slug: "terms",
    title_en: "Terms & Conditions",
    title_bn: "শর্তাবলী",
    content_en:
      "All prices are listed in Bangladeshi Taka (BDT) and include applicable VAT unless noted. Orders are subject to stock confirmation. Mispriced items may be cancelled with full refund.",
    content_bn: "সকল মূল্য বাংলাদেশি টাকায় (BDT) প্রদর্শিত। স্টক সাপেক্ষে অর্ডার নিশ্চিত করা হয়।",
    is_published: true,
  },
  {
    slug: "privacy",
    title_en: "Privacy Policy",
    title_bn: "গোপনীয়তা নীতি",
    content_en:
      "We collect only the information needed to fulfill your orders, process payments securely via SSLCommerz/bKash, and provide warranty support. We never sell customer data.",
    content_bn:
      "অর্ডার ডেলিভারি, নিরাপদ পেমেন্ট ও ওয়ারেন্টি সেবার জন্য প্রয়োজনীয় তথ্যই কেবল সংরক্ষণ করা হয়।",
    is_published: true,
  },
  {
    slug: "refund-return",
    title_en: "Refund & Return Policy",
    title_bn: "রিফান্ড ও রিটার্ন নীতি",
    content_en:
      "Unopened items or DOA (Dead on Arrival) hardware may be returned within 7 days of delivery with original packaging and invoice. Refunds to bKash/card take 5–7 business days.",
    content_bn:
      "ডেলিভারির ৭ দিনের মধ্যে অক্ষত প্যাকেজিং ও ইনভয়েস সহ পণ্য রিটার্ন করা যাবে। রিফান্ড ৫–৭ কর্মদিবসে সম্পন্ন হয়।",
    is_published: true,
  },
  {
    slug: "warranty",
    title_en: "Warranty Policy",
    title_bn: "ওয়ারেন্টি নীতি",
    content_en:
      "Every product sold at ODL Tech carries official brand or importer warranty as stated on the product page. Physical damage, burn marks, or liquid spills void manufacturer warranty.",
    content_bn:
      "প্রতিটি পণ্যে নির্ধারিত অফিসিয়াল ওয়ারেন্টি প্রযোজ্য। ভৌত ক্ষতি বা তরল পদার্থের ক্ষতি ওয়ারেন্টির আওতাভুক্ত নয়।",
    is_published: true,
  },
  {
    slug: "emi-info",
    title_en: "EMI Facility",
    title_bn: "ইএমআই সুবিধা",
    content_en:
      "Enjoy 0% EMI for 3, 6, 9, or 12 months on eligible orders above ৳10,000 using major Bangladeshi bank credit cards at checkout or in our Dhaka, Chattogram, and Sylhet showrooms.",
    content_bn: "১০,০০০ টাকার বেশি অর্ডারে ৩, ৬, ৯ বা ১২ মাসের ০% ইএমআই সুবিধা উপভোগ করুন।",
    is_published: true,
  },
  {
    slug: "loyalty-info",
    title_en: "ODL Loyalty Rewards",
    title_bn: "ওডিএল লয়্যালটি রিওয়ার্ডস",
    content_en:
      "Earn 1 Loyalty Point for every ৳100 spent once your order is delivered. Each point equals ৳1 discount on future orders at checkout.",
    content_bn:
      "অর্ডার ডেলিভারড হলে প্রতি ১০০ টাকায় ১ লয়্যালটি পয়েন্ট পান। প্রতিটি পয়েন্ট পরবর্তী অর্ডারে ১ টাকা ছাড় হিসেবে ব্যবহারযোগ্য।",
    is_published: true,
  },
  {
    slug: "faq",
    title_en: "Frequently Asked Questions",
    title_bn: "সচরাচর জিজ্ঞাসিত প্রশ্ন",
    content_en:
      "Q: How fast is Dhaka delivery? A: Within 24–48 hours (৳60). Outside Dhaka takes 2–4 business days (৳130). Free delivery on orders above ৳50,000.\nQ: Can I pick up from a showroom? A: Yes, select Store Pickup at checkout for Dhanmondi, Banani, Chattogram, or Sylhet.",
    content_bn:
      "প্রশ্ন: ঢাকায় ডেলিভারি কত সময় লাগে? উত্তর: ২৪–৪৮ ঘণ্টা (৬০ টাকা)। ঢাকার বাইরে ২–৪ কর্মদিবস (১৩০ টাকা)। ৫০,০০০ টাকার বেশি অর্ডারে ফ্রি ডেলিভারি।",
    is_published: true,
  },
];
