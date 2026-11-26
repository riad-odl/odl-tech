import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import "./globals.css";
import { getCategoryTree } from "@/server/queries/catalog";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MiniCartDrawer } from "@/components/cart/MiniCartDrawer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "ODL Tech";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Computers, Laptops & Custom PCs in Bangladesh`,
    template: `%s | ${siteName}`,
  },
  description:
    "Shop laptops, PC components, monitors, networking, and custom PC builds in Bangladesh with BDT pricing, 0% EMI, bKash, Cash on Delivery, and showroom pickup.",
  icons: {
    icon: "/brand/favicon.svg",
  },
  openGraph: {
    type: "website",
    siteName,
    title: `${siteName} — Computers & Electronics in Bangladesh`,
    description:
      "Genuine tech gear, smart PC Builder, and fast nationwide delivery across Bangladesh.",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [locale, messages, categories] = await Promise.all([
    getLocale(),
    getMessages(),
    getCategoryTree(),
  ]);

  const hotline = process.env.NEXT_PUBLIC_HOTLINE || "09612-000111";
  const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@odltech.test";

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="bg-surface text-foreground flex min-h-full flex-col"
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <SiteHeader categories={categories} siteName={siteName} hotline={hotline} />
          <MiniCartDrawer />
          <main className="flex-1">{children}</main>
          <SiteFooter siteName={siteName} hotline={hotline} supportEmail={supportEmail} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
