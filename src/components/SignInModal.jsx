"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LoaderCircle, LockKeyhole, X } from "lucide-react";

export default function SignInModal({
  open,
  onClose,
  onGoogleSignIn,
  loading,
  error,
}) {
  const googleButtonRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => googleButtonRef.current?.focus(), 80);

    const handleEscape = (event) => {
      if (event.key === "Escape" && !loading) onClose();
    };
    window.addEventListener("keydown", handleEscape);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, loading, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] grid place-items-center bg-slate-950/55 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !loading) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sign-in-title"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="relative w-full max-w-md overflow-hidden rounded-[24px] border border-white/20 bg-white shadow-[0_30px_90px_rgba(15,23,42,.28)]"
          >
            <div className="h-1.5 bg-[#635bff]" />
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              aria-label="Close sign-in dialog"
              className="absolute right-4 top-5 grid h-9 w-9 place-items-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
            >
              <X size={18} />
            </button>

            <div className="p-6 sm:p-8">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#635bff]/10 text-[#635bff]">
                <LockKeyhole size={21} />
              </span>
              <h2
                id="sign-in-title"
                className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-slate-950"
              >
                Welcome back
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Sign in securely with your Google account.
              </p>

              {error && (
                <p
                  role="alert"
                  className="mt-5 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                ref={googleButtonRef}
                type="button"
                onClick={onGoogleSignIn}
                disabled={loading}
                className="mt-7 flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={17} className="animate-spin" />
                    Opening Google...
                  </>
                ) : (
                  <>
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-xs font-bold text-[#4285f4]">
                      G
                    </span>
                    Continue with Google
                  </>
                )}
              </button>

              <p className="mt-5 text-center text-[11px] leading-5 text-slate-400">
                Google authentication opens in a secure popup window.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
