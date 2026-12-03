"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Lock, ShieldAlert } from "lucide-react";
import { SagaraLogo } from "@/components/brand/SagaraLogo";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [checkingSession, setCheckingSession] = useState(isSupabaseConfigured);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    let active = true;
    async function checkExistingSession() {
      if (!supabase) return;
      const { data } = await supabase.auth.getSession();
      if (!active) return;
      if (data.session) {
        router.replace("/admin");
        return;
      }
      setCheckingSession(false);
    }

    void checkExistingSession();
    return () => {
      active = false;
    };
  }, [router]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const supabase = getSupabaseClient();
    if (!supabase) {
      setErrorMsg(
        "Environment variable NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY belum terpasang."
      );
      return;
    }

    setSubmitting(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setSubmitting(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    router.replace("/admin");
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#06223D] via-[#041222] to-[#030C16] px-4 py-12 text-[#EAF4F8]">
      <div className="grain-overlay pointer-events-none absolute inset-0" />

      <div className="relative w-full max-w-md rounded-3xl border border-[#5ED3D5]/20 bg-[#030C16]/85 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-9">
        <div className="mb-6 flex items-center justify-between border-b border-[#5ED3D5]/15 pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6] transition-colors hover:text-[#5ED3D5]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#FF5A1F]">
            AUTH GATE
          </span>
        </div>

        <div className="mb-6">
          <SagaraLogo variant="white" showWordmark className="mb-5 h-10 w-auto" />
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#5ED3D5]">
            <Lock className="h-3.5 w-3.5 text-[#FF5A1F]" />
            <span>MISSION CONTROL</span>
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#EAF4F8]">
            Admin Console Login
          </h1>
          <p className="mt-1.5 text-sm text-[#9BC2D6]">
            Masuk menggunakan akun Supabase Auth untuk mengelola konten Hero dan
            galeri foto Sagara Itenas.
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 p-3.5 text-xs text-[#EAF4F8]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" />
            <div>
              <div className="font-mono font-semibold uppercase tracking-[0.14em] text-[#FF5A1F]">
                Supabase Env Belum Ditemukan
              </div>
              <p className="mt-1 text-[#9BC2D6]">
                Set{" "}
                <code className="text-[#EAF4F8]">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
                dan{" "}
                <code className="text-[#EAF4F8]">
                  NEXT_PUBLIC_SUPABASE_ANON_KEY
                </code>{" "}
                di <code className="text-[#EAF4F8]">.env.local</code>.
              </p>
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="mb-5 rounded-2xl border border-red-400/40 bg-red-500/10 p-3.5 font-mono text-xs text-red-200">
            {errorMsg}
          </div>
        )}

        {checkingSession ? (
          <div className="py-8 text-center font-mono text-xs uppercase tracking-[0.2em] text-[#5ED3D5]">
            MEMERIKSA SESI AUTENTIKASI...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]"
              >
                Email Admin
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@sagara-itenas.id"
                className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#061829]/80 px-3.5 py-2.5 text-sm text-[#EAF4F8] outline-none transition-colors focus:border-[#5ED3D5]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-[#9BC2D6]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[#5ED3D5]/25 bg-[#061829]/80 px-3.5 py-2.5 pr-10 text-sm text-[#EAF4F8] outline-none transition-colors focus:border-[#5ED3D5]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9BC2D6] hover:text-[#EAF4F8]"
                  aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || !isSupabaseConfigured}
              className="mt-2 w-full rounded-full bg-[#FF5A1F] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#030C16] transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? "AUTHENTICATING..." : "SIGN IN TO MISSION CONTROL"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
