import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { getStoresList } from "@/server/queries/catalog";

export const metadata: Metadata = {
  title: "Showroom Locator",
  description: "Visit ODL Tech showrooms in Dhaka (Dhanmondi & Banani), Chattogram, and Sylhet.",
};

export default async function StoresPage() {
  const [locale, stores] = await Promise.all([getLocale(), getStoresList()]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-foreground text-2xl font-extrabold">
        {locale === "bn" ? "আমাদের শোরুম সমূহ" : "ODL Tech Showrooms"}
      </h1>
      <p className="text-muted-foreground mt-1 text-sm">
        {locale === "bn"
          ? "অনলাইন অর্ডার করে যেকোনো শোরুম থেকে ফ্রি পিকআপ করুন।"
          : "Experience hardware in person or pick up your online order for free."}
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {stores.map((s) => (
          <div
            key={s.slug}
            className="border-border bg-surface-elevated flex flex-col justify-between rounded-2xl border p-6"
          >
            <div>
              <span className="bg-primary/10 text-primary inline-block rounded-full px-3 py-1 text-xs font-bold">
                {s.city}
              </span>
              <h2 className="text-foreground mt-3 text-lg font-extrabold">
                {locale === "bn" ? s.name_bn : s.name_en}
              </h2>
              <div className="text-muted-foreground mt-3 space-y-2 text-sm">
                <p className="flex items-start gap-2">
                  <MapPin className="text-accent mt-0.5 h-4 w-4 shrink-0" />
                  <span>{locale === "bn" ? s.address_bn : s.address_en}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="text-primary h-4 w-4 shrink-0" />
                  <span>{s.phone}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="text-primary h-4 w-4 shrink-0" />
                  <span>{locale === "bn" ? s.hours_bn : s.hours_en}</span>
                </p>
              </div>
            </div>

            {s.map_url && (
              <a
                href={s.map_url}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border text-foreground hover:bg-muted mt-5 inline-flex w-fit items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-bold"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open in Google Maps
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
