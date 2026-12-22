"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signIn, useSession } from "next-auth/react";
import { ArrowLeft, LoaderCircle, LockKeyhole } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const { status } = useSession();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "authenticated") router.replace("/profile");
  }, [router, status]);

  const loginWithGoogle = async () => {
    setLoading(true);
    setError("");
    try {
      await signIn("google", {
        callbackUrl: "/profile",
        redirect: true,
      });
    } catch {
      setLoading(false);
      setError("Google sign-in failed. Please try again.");
    }
  };

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-slate-50 px-4 py-10">
      <div className="grid-pattern pointer-events-none absolute inset-0" />
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#635bff]/10 blur-3xl" />

      <section className="relative w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_30px_90px_rgba(15,23,42,.12)] sm:p-9">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-slate-950"
        >
          <ArrowLeft size={15} />
          Back to Nexora
        </Link>

        <span className="mt-8 grid h-12 w-12 place-items-center rounded-2xl bg-[#635bff]/10 text-[#635bff]">
          <LockKeyhole size={23} />
        </span>
        <h1 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-slate-950">
          Sign in to Nexora
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Continue with Google and go directly to your Nexora profile.
        </p>

        {error && (
          <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={loginWithGoogle}
          disabled={loading || status === "loading"}
          className="mt-8 flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? (
            <>
              <LoaderCircle size={17} className="animate-spin" />
              Opening Google...
            </>
          ) : (
            <>
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#4285f4] text-xs font-bold text-white">
                G
              </span>
              Continue with Google
            </>
          )}
        </button>

        <p className="mt-6 text-center text-[11px] leading-5 text-slate-400">
          By continuing, you agree to Nexora&apos;s terms and privacy policy.
        </p>
      </section>
    </main>
  );
}
