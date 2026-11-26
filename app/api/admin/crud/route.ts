import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/admin-guard";
import { createAdminClient } from "@/lib/supabase/admin";

const ALLOWED_TABLES = new Set([
  "categories",
  "brands",
  "coupons",
  "banners",
  "blog_posts",
  "pages",
  "stores",
  "reviews",
  "questions_answers",
  "loyalty_transactions",
  "profiles",
]);

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session.authorized) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  try {
    const { table, action, payload, id } = await req.json();
    if (!ALLOWED_TABLES.has(table)) {
      return NextResponse.json({ error: "Invalid table" }, { status: 400 });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key || url.includes("your-project")) {
      return NextResponse.json({ ok: true, demo: true });
    }

    const admin = createAdminClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const tbl = admin.from(table as any);

    if (action === "upsert") {
      await tbl.upsert(payload);
    } else if (action === "update" && id) {
      await tbl.update(payload).eq("id", id);
    } else if (action === "delete" && id) {
      await tbl.delete().eq("id", id);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Admin operation failed" }, { status: 500 });
  }
}
