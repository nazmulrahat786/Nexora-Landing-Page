"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-white py-10 sm:py-16">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[28px] bg-slate-950 px-6 py-16 text-center text-white sm:px-12 sm:py-20"
        >
          <div className="grid-pattern absolute inset-0 opacity-30" />
          <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[#635bff]/20 blur-3xl" />
          <div className="relative">
            <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-[#a9a4ff]">
              <Sparkles size={20} />
            </span>
            <h2 className="text-balance mx-auto mt-6 max-w-3xl text-3xl font-semibold tracking-[-0.04em] sm:text-4xl lg:text-[48px] lg:leading-[1.1]">
              Ready to build something amazing?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              Join thousands of modern teams using Nexora to turn ideas into results.
            </p>
            <a
              href="#pricing"
              className="group mx-auto mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#635bff] px-6 text-sm font-semibold text-white shadow-[0_14px_35px_rgba(99,91,255,.3)] transition hover:-translate-y-0.5 hover:bg-[#5048e5]"
            >
              Start Building for Free
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
