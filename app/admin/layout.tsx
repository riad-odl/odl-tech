import Link from "next/link";
import { redirect } from "next/navigation";
import {
  BarChart3,
  FileText,
  FolderTree,
  MessageSquare,
  Package,
  ShoppingBag,
  Tag,
} from "lucide-react";
import { getAdminSession } from "@/lib/auth/admin-guard";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: BarChart3 },
  { href: "/admin/products", label: "Products & CSV", icon: Package },
  { href: "/admin/orders", label: "Orders & Invoices", icon: ShoppingBag },
  { href: "/admin/catalog", label: "Categories & Brands", icon: FolderTree },
  { href: "/admin/promotions", label: "Coupons & Banners", icon: Tag },
  { href: "/admin/community", label: "Reviews, Q&A & Loyalty", icon: MessageSquare },
  { href: "/admin/cms", label: "Blog, Pages & Stores", icon: FileText },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  if (!session.authorized) {
    redirect("/auth/login");
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[240px_1fr]">
      <aside className="border-border bg-surface-elevated h-fit rounded-2xl border p-4">
        <div className="border-border border-b pb-3">
          <p className="text-accent text-xs font-bold tracking-wider uppercase">Admin Panel</p>
          <p className="text-muted-foreground mt-0.5 truncate text-xs">
            {session.email} ({session.role})
          </p>
        </div>

        <nav className="mt-3 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-foreground hover:bg-muted hover:text-primary flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold transition"
            >
              <item.icon className="text-primary h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <div className="min-w-0">{children}</div>
    </div>
  );
}
