import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";

const schema = z.object({
  companyName: z.string().min(2),
  contactName: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email(),
  requirements: z.string().min(10),
  estimatedBudget: z.number().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid quote request" },
        { status: 400 }
      );
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (url && key && !url.includes("your-project")) {
      const admin = createAdminClient();
      await admin.from("quote_requests").insert({
        company_name: parsed.data.companyName,
        contact_name: parsed.data.contactName,
        phone: parsed.data.phone,
        email: parsed.data.email,
        requirements: parsed.data.requirements,
        estimated_budget: parsed.data.estimatedBudget ?? null,
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to submit quote request" }, { status: 500 });
  }
}
