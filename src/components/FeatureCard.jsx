"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChartNoAxesCombined,
  Cloud,
  LayoutDashboard,
  PanelsTopLeft,
  Users,
  Workflow,
} from "lucide-react";

const iconMap = {
  LayoutDashboard,
  Users,
  ChartNoAxesCombined,
  PanelsTopLeft,
  Workflow,
  Cloud,
};

export default function FeatureCard({ feature, index }) {
  const Icon = iconMap[feature.icon];

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_10px_35px_rgba(15,23,42,.035)] transition-colors hover:border-[#635bff]/30 hover:shadow-[0_20px_45px_rgba(15,23,42,.08)]"
    >
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#635bff]/10 text-[#635bff] transition group-hover:bg-[#635bff] group-hover:text-white">
        <Icon size={21} strokeWidth={1.8} />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-slate-950">{feature.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
      <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-slate-700">
        Learn more
        <ArrowUpRight
          size={15}
          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </div>
    </motion.article>
  );
}
