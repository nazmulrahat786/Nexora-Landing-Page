"use client";

import { Quote, Star } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="relative overflow-hidden rounded-[26px] border border-slate-200 bg-slate-50 p-7 sm:p-10">
      <Quote
        size={70}
        strokeWidth={1}
        className="absolute -right-3 -top-4 text-[#635bff]/10"
      />
      <div className="relative">
        <div className="flex gap-1 text-amber-400" aria-label="5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((star) => (
            <Star key={star} size={15} fill="currentColor" />
          ))}
        </div>
        <blockquote className="mt-6 max-w-4xl text-balance text-xl font-medium leading-9 tracking-[-0.02em] text-slate-900 sm:text-2xl sm:leading-10">
          “{testimonial.review}”
        </blockquote>
        <div className="mt-8 flex items-center gap-4">
          <span
            className={`grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br ${testimonial.color} text-sm font-semibold text-white`}
          >
            {testimonial.initials}
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-950">{testimonial.name}</p>
            <p className="mt-1 text-xs text-slate-500">
              {testimonial.role} · {testimonial.company}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
