import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "@/types/database";

const STAFF_ROLES: UserRole[] = ["staff", "manager", "super_admin"];

export async function getAdminSession(): Promise<{
  authorized: boolean;
  role: UserRole | null;
  userId: string | null;
  email: string | null;
  reason?: string;
}> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || url.includes("your-project")) {
    // Allow local demo inspection when Supabase env is not yet configured
    return {
      authorized: true,
      role: "super_admin",
      userId: "demo-admin",
      email: "admin@odltech.test",
      reason: "demo_mode",
    };
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return {
        authorized: false,
        role: null,
        userId: null,
        email: null,
        reason: "unauthenticated",
      };
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    const role = (profile?.role ?? "customer") as UserRole;
    if (!STAFF_ROLES.includes(role)) {
      return {
        authorized: false,
        role,
        userId: user.id,
        email: user.email ?? null,
        reason: "forbidden",
      };
    }

    return { authorized: true, role, userId: user.id, email: user.email ?? null };
  } catch {
    return { authorized: false, role: null, userId: null, email: null, reason: "error" };
  }
}
