"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const configured = isSupabaseConfigured();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Authentication failed. Please check your credentials.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#eaf5fc] via-[#f5f5f7] to-[#eef4ea] px-4">
      <div className="w-full max-w-md rounded-[28px] border border-white bg-white/80 p-8 shadow-[0_30px_60px_-30px_rgba(36,84,122,0.35)] backdrop-blur-xl sm:p-10">
        <div className="mb-6 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/ONR_Logo.png"
            alt="One Nine Rezo"
            className="mx-auto h-10 w-auto"
          />
          <h1 className="font-heading mt-4 text-xl font-semibold text-[var(--onr-dark-text)]">
            One Nine Rezo CMS
          </h1>
          <p className="mt-1 text-xs text-[var(--onr-secondary-text)]">
            Authorised Administrator &amp; Team Portal
          </p>
        </div>

        {!configured && (
          <div className="mb-5 rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
            <strong>Supabase not configured yet.</strong> Add{" "}
            <code>NEXT_PUBLIC_SUPABASE_URL</code>, <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
            <code>SUPABASE_SERVICE_ROLE_KEY</code> to <code>.env.local</code> and run the SQL
            migrations to enable CMS login.
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@oneninerezo.com"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[var(--onr-deep-blue)] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-[var(--onr-secondary-text)]">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[var(--onr-deep-blue)] focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !configured}
            className="w-full rounded-lg bg-[var(--onr-deep-blue)] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In to CMS"}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-4 text-center">
          <Link href="/" className="text-xs text-[var(--onr-secondary-text)] hover:text-[var(--onr-deep-blue)]">
            ← Return to oneninerezo.com
          </Link>
        </div>
      </div>
    </div>
  );
}
