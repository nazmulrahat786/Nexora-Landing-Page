"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  Circle,
  Clock3,
  MoreHorizontal,
  Sparkles,
} from "lucide-react";

const taskRows = [
  ["Design system review", "Today", "80%", "bg-violet-500"],
  ["Mobile onboarding", "Tomorrow", "65%", "bg-cyan-500"],
  ["Launch checklist", "Friday", "42%", "bg-amber-400"],
];

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-glow relative min-h-screen overflow-hidden pt-[112px]"
    >
      <div className="grid-pattern pointer-events-none absolute inset-0" />
      <div className="section-shell relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#635bff]/15 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur"
          >
            <Sparkles size={15} className="text-[#635bff]" />
            The smarter way to work
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: "easeOut" }}
            className="text-balance text-[clamp(2.75rem,8vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-slate-950"
          >
            Build Better.
            <br />
            <span className="text-[#635bff]">Launch Faster.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mx-auto mt-7 max-w-2xl text-balance text-base leading-7 text-slate-600 sm:text-lg sm:leading-8"
          >
            Everything your team needs to plan, collaborate, and turn ideas into
            reality — all in one beautiful workspace.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.09, delayChildren: 0.28 } },
            }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <motion.a
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              href="#pricing"
              className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#635bff] px-6 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(99,91,255,.25)] transition hover:-translate-y-0.5 hover:bg-[#5048e5] hover:shadow-[0_16px_34px_rgba(99,91,255,.32)] sm:w-auto"
            >
              Get Started Free
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </motion.a>
            <motion.a
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              href="#features"
              className="flex h-12 w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:w-auto"
            >
              Explore Features
            </motion.a>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-4 text-xs font-medium text-slate-500"
          >
            No credit card required
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 26 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35, ease: "easeOut" }}
          className="relative mx-auto mt-16 max-w-[1120px] pb-20"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-3 top-20 hidden w-48 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-[0_20px_50px_rgba(15,23,42,.12)] backdrop-blur md:block lg:-left-12"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Weekly focus</span>
              <Clock3 size={14} className="text-[#635bff]" />
            </div>
            <p className="mt-3 text-2xl font-semibold text-slate-950">32.5h</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[72%] rounded-full bg-[#635bff]" />
            </div>
          </motion.div>

          <div className="overflow-hidden rounded-[24px] border border-slate-200/90 bg-white shadow-[0_35px_90px_rgba(15,23,42,.16)] sm:rounded-[28px]">
            <div className="flex h-12 items-center gap-2 border-b border-slate-100 px-4">
              <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
              <div className="mx-auto h-6 w-40 rounded-md bg-slate-50" />
            </div>
            <div className="grid min-h-[500px] grid-cols-[68px_1fr] sm:grid-cols-[190px_1fr]">
              <aside className="border-r border-slate-100 bg-slate-50/70 p-3 sm:p-5">
                <div className="mb-7 flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#635bff] text-xs font-bold text-white">
                    N
                  </span>
                  <span className="hidden text-sm font-semibold text-slate-900 sm:block">
                    Nexora
                  </span>
                </div>
                {["Overview", "Projects", "Tasks", "Team", "Analytics"].map(
                  (item, index) => (
                    <div
                      key={item}
                      className={`mb-2 flex items-center gap-3 rounded-lg px-2 py-2 text-xs ${
                        index === 0
                          ? "bg-white font-semibold text-[#635bff] shadow-sm"
                          : "text-slate-500"
                      }`}
                    >
                      <Circle size={12} fill={index === 0 ? "currentColor" : "none"} />
                      <span className="hidden sm:inline">{item}</span>
                    </div>
                  ),
                )}
              </aside>

              <div className="p-4 sm:p-6 lg:p-8">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-400">Workspace / Overview</p>
                    <h2 className="mt-1 text-xl font-semibold text-slate-950 sm:text-2xl">
                      Good morning, Alex
                    </h2>
                  </div>
                  <div className="flex -space-x-2">
                    {["AK", "MS", "JD"].map((initial, index) => (
                      <span
                        key={initial}
                        className={`grid h-8 w-8 place-items-center rounded-full border-2 border-white text-[9px] font-semibold text-white ${
                          ["bg-violet-500", "bg-cyan-500", "bg-amber-500"][index]
                        }`}
                      >
                        {initial}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {[
                    ["Active projects", "12", "+8%"],
                    ["Tasks done", "84", "+12%"],
                    ["Team focus", "92%", "+4%"],
                    ["Due soon", "7", "-2"],
                  ].map(([label, value, delta], index) => (
                    <div key={label} className="rounded-xl border border-slate-100 p-3 sm:p-4">
                      <p className="text-[10px] font-medium text-slate-400 sm:text-xs">
                        {label}
                      </p>
                      <div className="mt-2 flex items-end justify-between">
                        <span className="text-lg font-semibold text-slate-950 sm:text-2xl">
                          {value}
                        </span>
                        <span
                          className={`text-[9px] font-semibold ${
                            index === 3 ? "text-amber-600" : "text-emerald-600"
                          }`}
                        >
                          {delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 grid gap-4 lg:grid-cols-[1.45fr_.55fr]">
                  <div className="rounded-xl border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">Project tasks</p>
                        <p className="mt-1 text-[10px] text-slate-400">This week</p>
                      </div>
                      <MoreHorizontal size={18} className="text-slate-400" />
                    </div>
                    <div className="mt-4 space-y-3">
                      {taskRows.map(([name, date, progress, color]) => (
                        <div
                          key={name}
                          className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-lg bg-slate-50 p-3"
                        >
                          <div className="flex items-center gap-3">
                            <span className="grid h-5 w-5 place-items-center rounded-full border border-slate-200 bg-white">
                              <Check size={10} className="text-slate-400" />
                            </span>
                            <div>
                              <p className="text-[11px] font-medium text-slate-700">{name}</p>
                              <p className="mt-1 text-[9px] text-slate-400">{date}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-slate-200 sm:block">
                              <div className={`h-full ${color}`} style={{ width: progress }} />
                            </div>
                            <span className="text-[9px] font-semibold text-slate-500">
                              {progress}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-100 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-900">Activity</p>
                      <BarChart3 size={16} className="text-[#635bff]" />
                    </div>
                    <div className="mt-5 flex h-28 items-end gap-2">
                      {[35, 55, 42, 68, 52, 82, 72].map((height, index) => (
                        <div
                          key={index}
                          className={`flex-1 rounded-t-sm ${
                            index === 5 ? "bg-[#635bff]" : "bg-[#635bff]/15"
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-center text-[9px] text-slate-400">
                      Progress this week
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
