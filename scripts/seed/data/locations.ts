export interface SeedDivision {
  name_en: string;
  name_bn: string;
  slug: string;
  districts: {
    name_en: string;
    name_bn: string;
    slug: string;
    upazilas: { name_en: string; name_bn: string; slug: string }[];
  }[];
}

export const BD_LOCATIONS: SeedDivision[] = [
  {
    name_en: "Dhaka",
    name_bn: "ঢাকা",
    slug: "dhaka",
    districts: [
      {
        name_en: "Dhaka",
        name_bn: "ঢাকা",
        slug: "dhaka",
        upazilas: [
          { name_en: "Dhanmondi", name_bn: "ধানমন্ডি", slug: "dhanmondi" },
          { name_en: "Gulshan", name_bn: "গুলশান", slug: "gulshan" },
          { name_en: "Mirpur", name_bn: "মিরপুর", slug: "mirpur" },
          { name_en: "Uttara", name_bn: "উত্তরা", slug: "uttara" },
          { name_en: "Banani", name_bn: "বনানী", slug: "banani" },
          { name_en: "Motijheel", name_bn: "মতিঝিল", slug: "motijheel" },
          { name_en: "Savar", name_bn: "সাভার", slug: "savar" },
        ],
      },
      {
        name_en: "Gazipur",
        name_bn: "গাজীপুর",
        slug: "gazipur",
        upazilas: [
          { name_en: "Gazipur Sadar", name_bn: "গাজীপুর সদর", slug: "gazipur-sadar" },
          { name_en: "Tongi", name_bn: "টঙ্গী", slug: "tongi" },
          { name_en: "Kaliakair", name_bn: "কালিয়াকৈর", slug: "kaliakair" },
        ],
      },
      {
        name_en: "Narayanganj",
        name_bn: "নারায়ণগঞ্জ",
        slug: "narayanganj",
        upazilas: [
          { name_en: "Narayanganj Sadar", name_bn: "নারায়ণগঞ্জ সদর", slug: "narayanganj-sadar" },
          { name_en: "Fatullah", name_bn: "ফতুল্লা", slug: "fatullah" },
        ],
      },
    ],
  },
  {
    name_en: "Chattogram",
    name_bn: "চট্টগ্রাম",
    slug: "chattogram",
    districts: [
      {
        name_en: "Chattogram",
        name_bn: "চট্টগ্রাম",
        slug: "chattogram",
        upazilas: [
          { name_en: "Agrabad", name_bn: "আগ্রাবাদ", slug: "agrabad" },
          { name_en: "GEC Circle", name_bn: "জিইসি সার্কেল", slug: "gec-circle" },
          { name_en: "Nasirabad", name_bn: "নাসিরাবাদ", slug: "nasirabad" },
          { name_en: "Pahartali", name_bn: "পাহাড়তলী", slug: "pahartali" },
        ],
      },
      {
        name_en: "Cox's Bazar",
        name_bn: "কক্সবাজার",
        slug: "coxs-bazar",
        upazilas: [
          { name_en: "Cox's Bazar Sadar", name_bn: "কক্সবাজার সদর", slug: "coxs-bazar-sadar" },
          { name_en: "Teknaf", name_bn: "টেকনাফ", slug: "teknaf" },
        ],
      },
    ],
  },
  {
    name_en: "Sylhet",
    name_bn: "সিলেট",
    slug: "sylhet",
    districts: [
      {
        name_en: "Sylhet",
        name_bn: "সিলেট",
        slug: "sylhet",
        upazilas: [
          { name_en: "Sylhet Sadar", name_bn: "সিলেট সদর", slug: "sylhet-sadar" },
          { name_en: "Zindabazar", name_bn: "জিন্দাবাজার", slug: "zindabazar" },
          { name_en: "Beanibazar", name_bn: "বিয়ানীবাজার", slug: "beanibazar" },
        ],
      },
      {
        name_en: "Moulvibazar",
        name_bn: "মৌলভীবাজার",
        slug: "moulvibazar",
        upazilas: [
          { name_en: "Moulvibazar Sadar", name_bn: "মৌলভীবাজার সদর", slug: "moulvibazar-sadar" },
          { name_en: "Sreemangal", name_bn: "শ্রীমঙ্গল", slug: "sreemangal" },
        ],
      },
    ],
  },
  {
    name_en: "Rajshahi",
    name_bn: "রাজশাহী",
    slug: "rajshahi",
    districts: [
      {
        name_en: "Rajshahi",
        name_bn: "রাজশাহী",
        slug: "rajshahi",
        upazilas: [
          { name_en: "Boalia", name_bn: "বোয়ালিয়া", slug: "boalia" },
          { name_en: "Motihar", name_bn: "মতিহার", slug: "motihar" },
        ],
      },
      {
        name_en: "Bogura",
        name_bn: "বগুড়া",
        slug: "bogura",
        upazilas: [{ name_en: "Bogura Sadar", name_bn: "বগুড়া সদর", slug: "bogura-sadar" }],
      },
    ],
  },
  {
    name_en: "Khulna",
    name_bn: "খুলনা",
    slug: "khulna",
    districts: [
      {
        name_en: "Khulna",
        name_bn: "খুলনা",
        slug: "khulna",
        upazilas: [
          { name_en: "Khulna Sadar", name_bn: "খুলনা সদর", slug: "khulna-sadar" },
          { name_en: "Sonadanga", name_bn: "সোনাডাঙ্গা", slug: "sonadanga" },
        ],
      },
      {
        name_en: "Jashore",
        name_bn: "যশোর",
        slug: "jashore",
        upazilas: [{ name_en: "Jashore Sadar", name_bn: "যশোর সদর", slug: "jashore-sadar" }],
      },
    ],
  },
  {
    name_en: "Barishal",
    name_bn: "বরিশাল",
    slug: "barishal",
    districts: [
      {
        name_en: "Barishal",
        name_bn: "বরিশাল",
        slug: "barishal",
        upazilas: [{ name_en: "Barishal Sadar", name_bn: "বরিশাল সদর", slug: "barishal-sadar" }],
      },
    ],
  },
  {
    name_en: "Rangpur",
    name_bn: "রংপুর",
    slug: "rangpur",
    districts: [
      {
        name_en: "Rangpur",
        name_bn: "রংপুর",
        slug: "rangpur",
        upazilas: [{ name_en: "Rangpur Sadar", name_bn: "রংপুর সদর", slug: "rangpur-sadar" }],
      },
    ],
  },
  {
    name_en: "Mymensingh",
    name_bn: "ময়মনসিংহ",
    slug: "mymensingh",
    districts: [
      {
        name_en: "Mymensingh",
        name_bn: "ময়মনসিংহ",
        slug: "mymensingh",
        upazilas: [
          { name_en: "Mymensingh Sadar", name_bn: "ময়মনসিংহ সদর", slug: "mymensingh-sadar" },
        ],
      },
    ],
  },
];
