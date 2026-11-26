"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Lock, Mail, Phone } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"email" | "phone">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: authErr } = await supabase.auth.signInWithPassword({ email, password });
      if (authErr) throw authErr;
      router.push("/account");
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const supabase = createClient();
      if (!otpSent) {
        const { error: otpErr } = await supabase.auth.signInWithOtp({ phone });
        if (otpErr) throw otpErr;
        setOtpSent(true);
      } else {
        const { error: verifyErr } = await supabase.auth.verifyOtp({
          phone,
          token: otp,
          type: "sms",
        });
        if (verifyErr) throw verifyErr;
        router.push("/account");
        router.refresh();
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    try {
      const supabase = createClient();
      const { error: oauthErr } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (oauthErr) throw oauthErr;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Google sign-in failed");
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="border-border bg-surface-elevated rounded-2xl border p-6 shadow-sm sm:p-8">
        <h1 className="text-foreground text-2xl font-extrabold">Sign in to ODL Tech</h1>
        <p className="text-muted-foreground mt-1 text-xs">
          Track orders, manage saved PC builds, and redeem loyalty points.
        </p>

        <div className="bg-surface mt-5 grid grid-cols-2 gap-2 rounded-lg p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setMode("email")}
            className={`rounded-md py-2 ${mode === "email" ? "bg-primary text-white" : "text-muted-foreground"}`}
          >
            Email & Password
          </button>
          <button
            type="button"
            onClick={() => setMode("phone")}
            className={`rounded-md py-2 ${mode === "phone" ? "bg-primary text-white" : "text-muted-foreground"}`}
          >
            Phone OTP
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-lg bg-rose-50 p-3 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        {mode === "email" ? (
          <form onSubmit={handleEmailLogin} className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold">Email</label>
              <div className="relative">
                <Mail className="text-muted-foreground absolute top-2.5 left-3 h-4 w-4" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-border bg-surface focus:border-primary w-full rounded-lg border py-2 pr-3 pl-9 text-sm outline-none"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Password</label>
              <div className="relative">
                <Lock className="text-muted-foreground absolute top-2.5 left-3 h-4 w-4" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-border bg-surface focus:border-primary w-full rounded-lg border py-2 pr-3 pl-9 text-sm outline-none"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-primary hover:bg-primary/90 w-full rounded-lg py-2.5 text-sm font-bold text-white disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        ) : (
          <form onSubmit={handlePhoneOtp} className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold">Phone (+8801...)</label>
              <div className="relative">
                <Phone className="text-muted-foreground absolute top-2.5 left-3 h-4 w-4" />
                <input
                  type="tel"
                  required
                  placeholder="+8801700000000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="border-border bg-surface focus:border-primary w-full rounded-lg border py-2 pr-3 pl-9 text-sm outline-none"
                />
              </div>
            </div>
            {otpSent && (
              <div>
                <label className="mb-1 block text-xs font-semibold">6-digit OTP</label>
                <input
                  type="text"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="border-border bg-surface focus:border-primary w-full rounded-lg border px-3 py-2 text-sm outline-none"
                />
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="bg-primary hover:bg-primary/90 w-full rounded-lg py-2.5 text-sm font-bold text-white disabled:opacity-60"
            >
              {otpSent ? "Verify OTP" : "Send OTP"}
            </button>
          </form>
        )}

        <div className="text-muted-foreground my-5 flex items-center gap-3 text-xs">
          <div className="bg-border h-px flex-1" />
          <span>OR</span>
          <div className="bg-border h-px flex-1" />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="border-border bg-surface text-foreground hover:bg-muted w-full rounded-lg border py-2.5 text-xs font-bold"
        >
          Continue with Google
        </button>

        <p className="text-muted-foreground mt-5 text-center text-xs">
          New to ODL Tech?{" "}
          <Link href="/auth/register" className="text-primary font-bold hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
