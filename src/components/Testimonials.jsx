"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TestimonialCard from "@/components/TestimonialCard";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const previous = () =>
    setActive((current) => (current - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((current) => (current + 1) % testimonials.length);

  return (
    <section id="testimonials" className="section-padding scroll-mt-20 bg-white">
      <div className="section-shell">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#635bff]">
              Customer stories
            </p>
            <h2 className="text-balance mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-[46px]">
              Loved by people who build
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous testimonial"
              className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="grid h-11 w-11 place-items-center rounded-xl bg-slate-950 text-white transition hover:bg-[#635bff]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="mt-12 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <TestimonialCard testimonial={testimonials[active]} />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show testimonial from ${testimonial.name}`}
              aria-current={active === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all ${
                active === index ? "w-8 bg-[#635bff]" : "w-2 bg-slate-200 hover:bg-slate-300"
              }`}
            />
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              type="button"
              onClick={() => setActive(index)}
              className={`rounded-xl border p-4 text-left transition ${
                active === index
                  ? "border-[#635bff]/30 bg-[#635bff]/5"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <p className="text-sm font-semibold text-slate-900">{testimonial.name}</p>
              <p className="mt-1 text-xs text-slate-500">{testimonial.role}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
