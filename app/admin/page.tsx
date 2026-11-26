import { AlertTriangle, DollarSign, Package, ShoppingCart, TrendingUp } from "lucide-react";
import { getAllCatalogProducts } from "@/server/queries/catalog";
import { formatBDT } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const products = await getAllCatalogProducts();
  const lowStock = products.filter((p) => p.status !== "in_stock");
  const topProducts = products.slice(0, 5);

  const monthlyRevenue = [
    { month: "Jul", amount: 420000 },
    { month: "Aug", amount: 580000 },
    { month: "Sep", amount: 640000 },
    { month: "Oct", amount: 790000 },
    { month: "Nov", amount: 915000 },
  ];
  const maxRev = Math.max(...monthlyRevenue.map((m) => m.amount));

  return (
    <div className="space-y-6">
      <h1 className="text-foreground text-2xl font-extrabold">Admin Dashboard</h1>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Monthly Revenue",
            val: formatBDT(915000),
            icon: DollarSign,
            color: "text-emerald-600",
          },
          { label: "Total Orders", val: "148", icon: ShoppingCart, color: "text-primary" },
          {
            label: "Active Products",
            val: String(products.length),
            icon: Package,
            color: "text-accent",
          },
          {
            label: "Low / Out of Stock",
            val: String(lowStock.length),
            icon: AlertTriangle,
            color: "text-rose-600",
          },
        ].map((kpi) => (
          <div key={kpi.label} className="border-border bg-surface-elevated rounded-2xl border p-5">
            <div className="text-muted-foreground flex items-center justify-between text-xs font-bold">
              <span>{kpi.label}</span>
              <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
            </div>
            <p className="text-foreground mt-2 text-2xl font-extrabold">{kpi.val}</p>
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="border-border bg-surface-elevated rounded-2xl border p-6">
        <h2 className="flex items-center gap-2 text-base font-bold">
          <TrendingUp className="text-primary h-4 w-4" /> Revenue Trend (BDT)
        </h2>
        <div className="mt-6 flex h-44 items-end gap-4">
          {monthlyRevenue.map((m) => (
            <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
              <span className="text-muted-foreground text-[11px] font-bold">
                {formatBDT(m.amount)}
              </span>
              <div
                className="bg-primary w-full max-w-[56px] rounded-t-lg transition-all"
                style={{ height: `${Math.round((m.amount / maxRev) * 120)}px` }}
              />
              <span className="text-foreground text-xs font-bold">{m.month}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Low Stock Alerts */}
        <div className="border-border bg-surface-elevated rounded-2xl border p-5">
          <h2 className="text-foreground text-base font-bold">Stock Alerts</h2>
          <ul className="divide-border mt-3 divide-y text-xs">
            {lowStock.map((p) => (
              <li key={p.id} className="flex items-center justify-between py-2.5">
                <span className="text-foreground font-medium">{p.name}</span>
                <span className="rounded bg-rose-50 px-2 py-0.5 font-bold text-rose-700 uppercase">
                  {p.status.replace("_", " ")}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Top Products */}
        <div className="border-border bg-surface-elevated rounded-2xl border p-5">
          <h2 className="text-foreground text-base font-bold">Top Catalog Products</h2>
          <ul className="divide-border mt-3 divide-y text-xs">
            {topProducts.map((p) => (
              <li key={p.id} className="flex items-center justify-between py-2.5">
                <span className="text-foreground truncate font-medium">{p.name}</span>
                <span className="text-primary font-bold">{formatBDT(p.price)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
