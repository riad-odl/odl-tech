import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "ODL Tech";
  return {
    name: `${siteName} — Computers & Electronics`,
    short_name: siteName,
    description:
      "Shop laptops, custom PCs, monitors, and networking gear across Bangladesh with BDT pricing, 0% EMI, bKash, and Cash on Delivery.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0f4c81",
    icons: [
      {
        src: "/brand/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
