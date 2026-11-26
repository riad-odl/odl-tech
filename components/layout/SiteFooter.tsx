"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Mail, MapPin, Phone, Send } from "lucide-react";

interface SiteFooterProps {
  siteName: string;
  hotline: string;
  supportEmail: string;
}

export function SiteFooter({ siteName, hotline, supportEmail }: SiteFooterProps) {
  const t = useTranslations("footer");
  const locale = useLocale() === "bn" ? "bn" : "en";
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("done");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer className="border-border bg-secondary text-secondary-foreground mt-16 border-t">
      {/* Newsletter Banner */}
      <div className="bg-primary/90 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row">
          <div>
            <h3 className="text-lg font-bold text-white">{t("newsletterTitle")}</h3>
            <p className="text-sm text-white/80">{t("newsletterDesc")}</p>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full max-w-md gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("newsletterPlaceholder")}
              className="text-foreground flex-1 rounded-lg bg-white px-4 py-2.5 text-sm outline-none"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="bg-accent hover:bg-accent/90 flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>{t("subscribe")}</span>
            </button>
          </form>
          {status === "done" && (
            <p className="text-xs font-medium text-emerald-300">{t("subscribed")}</p>
          )}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h4 className="text-lg font-extrabold tracking-tight text-white">{siteName}</h4>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{t("aboutText")}</p>
          <div className="mt-4 space-y-2 text-sm text-slate-300">
            <p className="flex items-center gap-2">
              <Phone className="text-accent h-4 w-4" />
              <span>{hotline}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="text-accent h-4 w-4" />
              <span>{supportEmail}</span>
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="text-accent h-4 w-4" />
              <span>
                {locale === "bn" ? "ধানমন্ডি, ঢাকা ১২০৫, বাংলাদেশ" : "Dhanmondi, Dhaka 1205, BD"}
              </span>
            </p>
          </div>
        </div>

        <div>
          <h5 className="font-semibold text-white">{t("customerCare")}</h5>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>
              <Link href="/track-order" className="hover:text-accent">
                {locale === "bn" ? "অর্ডার ট্র্যাক করুন" : "Track Order"}
              </Link>
            </li>
            <li>
              <Link href="/pages/emi-info" className="hover:text-accent">
                {locale === "bn" ? "০% ইএমআই সুবিধা" : "0% EMI Facility"}
              </Link>
            </li>
            <li>
              <Link href="/pages/loyalty-info" className="hover:text-accent">
                {locale === "bn" ? "লয়্যালটি পয়েন্টস" : "Loyalty Points"}
              </Link>
            </li>
            <li>
              <Link href="/pages/warranty" className="hover:text-accent">
                {locale === "bn" ? "ওয়ারেন্টি নীতি" : "Warranty Policy"}
              </Link>
            </li>
            <li>
              <Link href="/pages/refund-return" className="hover:text-accent">
                {locale === "bn" ? "রিফান্ড ও রিটার্ন" : "Refund & Return"}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="font-semibold text-white">{t("company")}</h5>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>
              <Link href="/pages/about" className="hover:text-accent">
                {locale === "bn" ? "আমাদের সম্পর্কে" : "About ODL Tech"}
              </Link>
            </li>
            <li>
              <Link href="/stores" className="hover:text-accent">
                {locale === "bn" ? "শোরুম লোকেটর" : "Showroom Locator"}
              </Link>
            </li>
            <li>
              <Link href="/brands" className="hover:text-accent">
                {locale === "bn" ? "সকল ব্র্যান্ড" : "All Brands"}
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-accent">
                {locale === "bn" ? "টেক ব্লগ" : "Tech Blog"}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-accent">
                {locale === "bn" ? "যোগাযোগ" : "Contact Us"}
              </Link>
            </li>
            <li>
              <Link href="/pages/terms" className="hover:text-accent">
                {locale === "bn" ? "শর্তাবলী" : "Terms & Conditions"}
              </Link>
            </li>
            <li>
              <Link href="/pages/privacy" className="hover:text-accent">
                {locale === "bn" ? "গোপনীয়তা নীতি" : "Privacy Policy"}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="font-semibold text-white">{t("showrooms")}</h5>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>Dhanmondi Flagship — Dhaka</li>
            <li>Banani Experience Zone — Dhaka</li>
            <li>GEC Circle Branch — Chattogram</li>
            <li>Zindabazar Hub — Sylhet</li>
          </ul>
          <div className="mt-5">
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              {t("paymentMethods")}
            </p>
            <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded bg-pink-600 px-2.5 py-1 text-white">bKash</span>
              <span className="rounded bg-sky-600 px-2.5 py-1 text-white">SSLCommerz</span>
              <span className="rounded bg-emerald-600 px-2.5 py-1 text-white">
                Cash on Delivery
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {siteName}. {t("rights")}
      </div>
    </footer>
  );
}
