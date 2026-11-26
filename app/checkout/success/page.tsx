import Link from "next/link";
import { CheckCircle2, Package, Truck } from "lucide-react";
import { formatBDT } from "@/lib/utils";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; total?: string; method?: string }>;
}) {
  const { order, total, method } = await searchParams;

  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <div className="border-border bg-surface-elevated rounded-2xl border p-8 shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="text-foreground mt-4 text-2xl font-extrabold">Order Confirmed!</h1>
        <p className="text-muted-foreground mt-2 text-sm">
          Thank you for shopping with ODL Tech. Your order has been received and is being processed.
        </p>

        <div className="bg-surface mt-6 space-y-2 rounded-xl p-4 text-left text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Order Number</span>
            <span className="text-primary font-mono font-bold">{order ?? "ODL-NEW"}</span>
          </div>
          {total && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Amount</span>
              <span className="text-foreground font-bold">{formatBDT(Number(total))}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-muted-foreground">Payment Method</span>
            <span className="font-semibold uppercase">{method ?? "COD"}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href={order ? `/track-order?order=${encodeURIComponent(order)}` : "/track-order"}
            className="bg-primary flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold text-white"
          >
            <Truck className="h-4 w-4" />
            Track Order
          </Link>
          <Link
            href="/products"
            className="border-border text-foreground hover:bg-muted flex items-center gap-2 rounded-lg border px-5 py-2.5 text-xs font-bold"
          >
            <Package className="h-4 w-4" />
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
