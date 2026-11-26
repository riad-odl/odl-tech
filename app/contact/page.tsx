import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Reach ODL Tech support, warranty desk, or corporate sales in Bangladesh.",
};

export default function ContactPage() {
  const hotline = process.env.NEXT_PUBLIC_HOTLINE || "09612-000111";
  const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@odltech.test";

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-foreground text-2xl font-extrabold">Contact ODL Tech</h1>
      <p className="text-muted-foreground mt-1 text-sm">
        Our support engineers and sales advisors are available Saturday to Thursday, 10:00 AM – 8:30
        PM.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="border-border bg-surface-elevated rounded-2xl border p-5">
          <Phone className="text-primary h-5 w-5" />
          <h2 className="mt-3 text-sm font-bold">Hotline</h2>
          <p className="text-muted-foreground mt-1 text-sm">{hotline}</p>
        </div>
        <div className="border-border bg-surface-elevated rounded-2xl border p-5">
          <Mail className="text-primary h-5 w-5" />
          <h2 className="mt-3 text-sm font-bold">Email Support</h2>
          <p className="text-muted-foreground mt-1 text-sm">{email}</p>
        </div>
        <div className="border-border bg-surface-elevated rounded-2xl border p-5">
          <MapPin className="text-primary h-5 w-5" />
          <h2 className="mt-3 text-sm font-bold">Flagship Showroom</h2>
          <p className="text-muted-foreground mt-1 text-sm">House 14, Road 6, Dhanmondi, Dhaka</p>
          <Link href="/stores" className="text-accent mt-2 inline-block text-xs font-bold">
            View All 4 Showrooms →
          </Link>
        </div>
      </div>
    </div>
  );
}
