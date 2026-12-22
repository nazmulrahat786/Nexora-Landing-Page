"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CheckCircle2, X } from "lucide-react";

export default function PricingCard({ plan }) {
  const [purchaseOpen, setPurchaseOpen] = useState(false);

  useEffect(() => {
    if (!purchaseOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEscape = (event) => {
      if (event.key === "Escape") setPurchaseOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [purchaseOpen]);

  return (
    <>
      <article
        className={`relative flex flex-col rounded-2xl border p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_55px_rgba(15,23,42,.11)] ${
          plan.popular
            ? "border-[#635bff] bg-slate-950 text-white shadow-[0_24px_55px_rgba(15,23,42,.14)]"
            : "border-slate-200 bg-white text-slate-950"
        }`}
      >
        {plan.popular && (
          <span className="absolute right-5 top-5 rounded-full bg-[#635bff] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
            Most Popular
          </span>
        )}
        <p className={`text-sm font-semibold ${plan.popular ? "text-white" : "text-slate-900"}`}>
          {plan.name}
        </p>
        <p className={`mt-4 text-sm leading-6 ${plan.popular ? "text-slate-400" : "text-slate-500"}`}>
          {plan.description}
        </p>
        <div className="mt-7 flex items-end gap-1">
          <span className="text-4xl font-semibold tracking-[-0.04em]">{plan.price}</span>
          <span className={`pb-1 text-xs ${plan.popular ? "text-slate-400" : "text-slate-500"}`}>
            {plan.period}
          </span>
        </div>
        <ul className="mt-7 flex-1 space-y-3">
          {plan.features.map((feature) => (
            <li
              key={feature}
              className={`flex items-center gap-3 text-sm ${
                plan.popular ? "text-slate-300" : "text-slate-600"
              }`}
            >
              <span
                className={`grid h-5 w-5 place-items-center rounded-full ${
                  plan.popular
                    ? "bg-[#635bff]/20 text-[#a9a4ff]"
                    : "bg-[#635bff]/10 text-[#635bff]"
                }`}
              >
                <Check size={12} strokeWidth={2.5} />
              </span>
              {feature}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setPurchaseOpen(true)}
          className={`mt-8 flex h-12 w-full items-center justify-center rounded-xl text-sm font-semibold transition hover:-translate-y-0.5 ${
            plan.popular
              ? "bg-[#635bff] text-white hover:bg-[#5048e5]"
              : "border border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          {plan.cta}
        </button>
      </article>

      <AnimatePresence>
        {purchaseOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/55 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setPurchaseOpen(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`purchase-title-${plan.name}`}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="relative w-full max-w-md rounded-[24px] border border-white/20 bg-white p-7 text-center shadow-[0_30px_90px_rgba(15,23,42,.28)] sm:p-9"
            >
              <button
                type="button"
                onClick={() => setPurchaseOpen(false)}
                aria-label="Close demo purchase"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} />
              </button>

              <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={34} strokeWidth={1.8} />
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-600">
                Demo purchase successful
              </p>
              <h2
                id={`purchase-title-${plan.name}`}
                className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-slate-950"
              >
                {plan.name} plan selected
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                This is a demo purchase. No payment was taken and no real
                subscription was created.
              </p>
              <div className="mt-6 rounded-xl bg-slate-50 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-600">Demo amount</span>
                  <span className="font-semibold text-slate-950">
                    {plan.price} <span className="text-xs text-slate-400">{plan.period}</span>
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPurchaseOpen(false)}
                className="mt-6 h-12 w-full rounded-xl bg-[#635bff] text-sm font-semibold text-white transition hover:bg-[#5048e5]"
              >
                Continue
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
