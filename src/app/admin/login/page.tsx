"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { DentixButton } from "@/components/ui/MotionPrimitives";
import { Lock, Mail } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const configured = isSupabaseConfigured();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      if (authData.user) {
        const { data: adminRow, error: adminErr } = await supabase
          .from("admin_users")
          .select("id")
          .eq("user_id", authData.user.id)
          .eq("is_active", true)
          .maybeSingle();

        if (adminErr || !adminRow) {
          setError(
            adminErr
              ? `Database permission error: ${adminErr.message}. Run supabase/FIX_PERMISSIONS_AND_ADMIN.sql in Supabase SQL Editor.`
              : "Your account is signed in, but not yet registered in the admin_users table. Run supabase/FIX_PERMISSIONS_AND_ADMIN.sql in Supabase SQL Editor."
          );
          setLoading(false);
          return;
        }
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Could not sign in. Please check your Supabase configuration.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F6F7] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white border border-[#E5E8EC] p-8 sm:p-10 shadow-[0_20px_50px_rgba(20,23,26,0.06)] space-y-6">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#0e3e0e] mx-auto border border-[#d1d5db] p-1">
            <img
              src="/images/mt-logo.png"
              alt="MT Multi Speciality Dental Clinic"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="text-2xl font-bold text-[#1F2428]">Clinic Admin Login</h1>
          <p className="text-xs text-[#5C6570]">
            Sign in to manage appointments, doctors, treatments, and clinic settings.
          </p>
        </div>

        {!configured && (
          <div className="p-4 rounded-2xl bg-[#EAF9FD] border border-[#29B6D8]/40 text-xs text-[#1F2428] leading-relaxed">
            <strong>Supabase not configured yet:</strong> Add{" "}
            <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in{" "}
            <code>.env.local</code>, run <code>supabase/schema.sql</code>, and create your admin
            user in Supabase Auth + <code>admin_users</code> table.
          </div>
        )}

        {error && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#1F2428] flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#5A8F00]" />
              Admin Email
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@clinic.com"
              className="w-full px-4 py-3 rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] text-sm focus:outline-none focus:border-[#A8E62D] focus:bg-white"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#1F2428] flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#5A8F00]" />
              Password
            </span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] text-sm focus:outline-none focus:border-[#A8E62D] focus:bg-white"
            />
          </label>

          <DentixButton
            type="submit"
            variant="olive"
            size="md"
            disabled={loading || !configured}
            className="w-full"
          >
            {loading ? "Signing In..." : "Sign In to Dashboard"}
          </DentixButton>
        </form>

        <div className="text-center pt-2">
          <Link href="/" className="text-xs font-semibold text-[#5C6570] hover:text-[#1F2428]">
            ← Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
