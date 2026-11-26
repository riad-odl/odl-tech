"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Award, Cpu, Heart, LogOut, Package, Shield, User } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { formatBDT } from "@/lib/utils";

interface ProfileState {
  id: string;
  email: string | null;
  full_name: string | null;
  phone: string | null;
  role: string;
  loyalty_points: number;
}

interface OrderSummary {
  id: string;
  order_number: string;
  status: string;
  payment_method: string;
  total: number;
  created_at: string;
}

export default function AccountPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<ProfileState | null>(null);
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          setLoading(false);
          return;
        }
        const [{ data: prof }, { data: ord }] = await Promise.all([
          supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
          supabase
            .from("orders")
            .select("id, order_number, status, payment_method, total, created_at")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false }),
        ]);

        if (prof) {
          setProfile(prof as ProfileState);
          setFullName(prof.full_name ?? "");
          setPhone(prof.phone ?? "");
        } else {
          setProfile({
            id: user.id,
            email: user.email ?? null,
            full_name: user.user_metadata?.full_name ?? "",
            phone: user.phone ?? "",
            role: "customer",
            loyalty_points: 0,
          });
        }
        setOrders((ord as OrderSummary[]) ?? []);
      } catch {
        // Not configured or unauthenticated
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    const supabase = createClient();
    await supabase.from("profiles").update({ full_name: fullName, phone }).eq("id", profile.id);
    setSavedMsg("Profile updated!");
    setTimeout(() => setSavedMsg(""), 2500);
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-center text-sm">Loading account...</div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="border-border bg-surface-elevated rounded-2xl border p-8">
          <User className="text-primary mx-auto h-12 w-12" />
          <h1 className="mt-3 text-xl font-extrabold">Sign in to Your Account</h1>
          <p className="text-muted-foreground mt-2 text-xs">
            View your order history, loyalty points, wishlist, and saved PC builds.
          </p>
          <div className="mt-5 flex gap-3">
            <Link
              href="/auth/login"
              className="bg-primary flex-1 rounded-lg py-2.5 text-xs font-bold text-white"
            >
              Sign In
            </Link>
            <Link
              href="/auth/register"
              className="border-border text-foreground flex-1 rounded-lg border py-2.5 text-xs font-bold"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-foreground text-2xl font-extrabold">
            Welcome, {profile.full_name || profile.email}
          </h1>
          <p className="text-muted-foreground text-xs">{profile.email}</p>
        </div>
        <div className="flex items-center gap-3">
          {["staff", "manager", "super_admin"].includes(profile.role) && (
            <Link
              href="/admin"
              className="bg-secondary flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-white"
            >
              <Shield className="text-accent h-4 w-4" />
              Admin Panel
            </Link>
          )}
          <button
            type="button"
            onClick={handleSignOut}
            className="border-border flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border-border bg-surface-elevated rounded-xl border p-5">
          <div className="text-muted-foreground flex items-center gap-2 text-xs font-bold">
            <Award className="text-accent h-4 w-4" /> Loyalty Points
          </div>
          <p className="text-primary mt-2 text-2xl font-extrabold">{profile.loyalty_points} pts</p>
          <p className="text-muted-foreground text-xs">
            Worth ৳{profile.loyalty_points} at checkout
          </p>
        </div>
        <Link
          href="/account/wishlist"
          className="border-border bg-surface-elevated hover:border-primary rounded-xl border p-5"
        >
          <div className="text-muted-foreground flex items-center gap-2 text-xs font-bold">
            <Heart className="h-4 w-4 text-rose-500" /> Wishlist
          </div>
          <p className="text-foreground mt-2 text-sm font-bold">Manage Saved Products →</p>
        </Link>
        <Link
          href="/pc-builder"
          className="border-border bg-surface-elevated hover:border-primary rounded-xl border p-5"
        >
          <div className="text-muted-foreground flex items-center gap-2 text-xs font-bold">
            <Cpu className="text-primary h-4 w-4" /> PC Builder
          </div>
          <p className="text-foreground mt-2 text-sm font-bold">Build or Edit Custom Rig →</p>
        </Link>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Order History */}
        <div className="border-border bg-surface-elevated rounded-2xl border p-5">
          <h2 className="flex items-center gap-2 text-base font-bold">
            <Package className="text-primary h-4 w-4" /> Order History
          </h2>
          {orders.length === 0 ? (
            <p className="text-muted-foreground mt-4 text-sm">No orders placed yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="border-border bg-surface flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3.5 text-xs"
                >
                  <div>
                    <p className="text-primary font-mono font-bold">{ord.order_number}</p>
                    <p className="text-muted-foreground">
                      {new Date(ord.created_at).toLocaleDateString()} •{" "}
                      {ord.payment_method.toUpperCase()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">{formatBDT(ord.total)}</p>
                    <span className="bg-primary/10 text-primary rounded px-2 py-0.5 font-semibold capitalize">
                      {ord.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profile Edit */}
        <form
          onSubmit={handleSaveProfile}
          className="border-border bg-surface-elevated h-fit space-y-4 rounded-2xl border p-5"
        >
          <h2 className="text-base font-bold">Profile Settings</h2>
          <div>
            <label className="mb-1 block text-xs font-semibold">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Phone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-primary hover:bg-primary/90 w-full rounded-lg py-2.5 text-xs font-bold text-white"
          >
            Save Changes
          </button>
          {savedMsg && <p className="text-xs font-semibold text-emerald-700">{savedMsg}</p>}
        </form>
      </div>
    </div>
  );
}
