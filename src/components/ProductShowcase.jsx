"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Circle,
  MessageSquare,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

const tabs = [
  {
    id: "plan",
    label: "Plan",
    title: "Organize projects and tasks.",
    description:
      "Turn ambitious ideas into clear, connected plans that everyone can follow.",
  },
  {
    id: "collaborate",
    label: "Collaborate",
    title: "Keep your team connected.",
    description:
      "Share context, decisions, and feedback in the moment work happens.",
  },
  {
    id: "analyze",
    label: "Analyze",
    title: "Understand your team's progress.",
    description:
      "See momentum, spot blockers, and make confident decisions with live insights.",
  },
];

function PlanPreview() {
  return (
    <div className="grid gap-4 sm:grid-cols-[1fr_.65fr]">
      <div className="rounded-xl border border-slate-100 bg-white p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-900">Launch roadmap</p>
          <span className="rounded-md bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-700">
            On track
          </span>
        </div>
        <div className="mt-5 space-y-3">
          {[
            ["Research", "Completed", "w-full", "bg-emerald-500"],
            ["Design", "In progress", "w-[72%]", "bg-[#635bff]"],
            ["Development", "Up next", "w-[35%]", "bg-cyan-500"],
          ].map(([title, status, width, color]) => (
            <div key={title} className="rounded-lg bg-slate-50 p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-700">{title}</span>
                <span className="text-[9px] text-slate-400">{status}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
                <div className={`h-full rounded-full ${width} ${color}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-slate-100 bg-slate-950 p-4 text-white">
        <p className="text-[10px] uppercase tracking-[0.16em] text-slate-400">
          Next milestone
        </p>
        <p className="mt-3 text-lg font-semibold">Beta release</p>
        <p className="mt-2 text-xs leading-5 text-slate-400">
          12 tasks ready for final review.
        </p>
        <div className="mt-6 flex items-center gap-2">
          <div className="flex -space-x-2">
            {["bg-violet-400", "bg-cyan-400", "bg-amber-400"].map((color) => (
              <span key={color} className={`h-7 w-7 rounded-full border-2 border-slate-950 ${color}`} />
            ))}
          </div>
          <span className="text-[10px] text-slate-400">3 owners</span>
        </div>
      </div>
    </div>
  );
}

function CollaboratePreview() {
  return (
    <div className="grid gap-4 sm:grid-cols-[.72fr_1fr]">
      <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
        <p className="text-xs font-semibold text-slate-900">Team activity</p>
        <div className="mt-4 space-y-4">
          {[
            ["SC", "Sarah", "Shared a new brief", "bg-violet-500"],
            ["MC", "Michael", "Approved the flow", "bg-cyan-500"],
            ["ED", "Emma", "Left 3 comments", "bg-amber-500"],
          ].map(([initial, name, action, color]) => (
            <div key={name} className="flex items-center gap-3">
              <span className={`grid h-8 w-8 place-items-center rounded-full text-[9px] font-semibold text-white ${color}`}>
                {initial}
              </span>
              <div>
                <p className="text-[11px] font-medium text-slate-700">{name}</p>
                <p className="text-[9px] text-slate-400">{action}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-slate-100 bg-white p-4">
        <div className="flex items-center gap-2 text-[#635bff]">
          <MessageSquare size={15} />
          <span className="text-xs font-semibold">Project conversation</span>
        </div>
        <div className="mt-4 rounded-lg bg-slate-50 p-3">
          <p className="text-[11px] leading-5 text-slate-600">
            The new flow is ready for review. I added the final states and notes.
          </p>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-violet-500 text-[8px] text-white">
            SW
          </span>
          <span className="text-[9px] text-slate-400">Sarah · 2 min ago</span>
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
          <span className="text-[10px] text-slate-400">Write a reply...</span>
          <ArrowRight size={12} className="ml-auto text-[#635bff]" />
        </div>
      </div>
    </div>
  );
}

function AnalyzePreview() {
  return (
    <div className="grid gap-4 sm:grid-cols-[1fr_.72fr]">
      <div className="rounded-xl border border-slate-100 bg-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-900">Team momentum</p>
            <p className="mt-1 text-[9px] text-slate-400">Last 7 days</p>
          </div>
          <TrendingUp size={17} className="text-emerald-500" />
        </div>
        <div className="mt-6 flex h-32 items-end gap-2">
          {[32, 48, 42, 68, 55, 78, 88].map((height, index) => (
            <div
              key={index}
              className={`flex-1 rounded-t-md ${index === 6 ? "bg-[#635bff]" : "bg-[#635bff]/15"}`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
        <p className="text-xs font-semibold text-slate-900">Key insights</p>
        <div className="mt-4 space-y-3">
          {[
            ["Velocity", "+18%", "text-emerald-600"],
            ["On-time rate", "94%", "text-[#635bff]"],
            ["Open blockers", "3", "text-amber-600"],
          ].map(([label, value, color]) => (
            <div key={label} className="flex items-center justify-between rounded-lg bg-white p-3">
              <span className="text-[10px] text-slate-500">{label}</span>
              <span className={`text-sm font-semibold ${color}`}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  const [activeTab, setActiveTab] = useState("plan");
  const active = tabs.find((tab) => tab.id === activeTab);

  return (
    <section id="solutions" className="section-padding scroll-mt-20 bg-slate-50/70">
      <div className="section-shell">
        <div className="grid items-end gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#635bff]">
              One connected workspace
            </p>
            <h2 className="text-balance mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-[46px] lg:leading-[1.12]">
              One workspace. Endless possibilities.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-slate-600 lg:justify-self-end">
            Move from an early idea to an informed decision without losing context,
            momentum, or the people who make the work happen.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-[26px] border border-slate-200/90 bg-white shadow-[0_28px_70px_rgba(15,23,42,.09)]">
          <div className="grid lg:grid-cols-[280px_1fr]">
            <div className="border-b border-slate-100 p-4 lg:border-b-0 lg:border-r lg:p-6">
              <div role="tablist" aria-label="Product capabilities" className="flex gap-2 overflow-x-auto lg:flex-col scrollbar-hide">
                {tabs.map((tab, index) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    aria-controls={`${tab.id}-panel`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-w-max rounded-xl px-4 py-3 text-left transition lg:w-full ${
                      activeTab === tab.id
                        ? "bg-slate-950 text-white shadow-lg"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] opacity-60">
                      0{index + 1}
                    </span>
                    <span className="ml-3 text-sm font-semibold">{tab.label}</span>
                  </button>
                ))}
              </div>
              <div className="mt-6 hidden lg:block">
                <Sparkles size={18} className="text-[#635bff]" />
                <p className="mt-4 text-sm font-semibold text-slate-900">{active.title}</p>
                <p className="mt-2 text-xs leading-5 text-slate-500">{active.description}</p>
              </div>
            </div>

            <div className="min-h-[420px] p-5 sm:p-8 lg:p-10">
              <div className="mb-6 lg:hidden">
                <p className="text-lg font-semibold text-slate-950">{active.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-500">{active.description}</p>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  id={`${activeTab}-panel`}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="rounded-2xl bg-slate-50 p-4 sm:p-6"
                >
                  {activeTab === "plan" && <PlanPreview />}
                  {activeTab === "collaborate" && <CollaboratePreview />}
                  {activeTab === "analyze" && <AnalyzePreview />}
                </motion.div>
              </AnimatePresence>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
                <span className="flex items-center gap-2">
                  <Check size={14} className="text-emerald-500" /> Instant updates
                </span>
                <span className="flex items-center gap-2">
                  <Users size={14} className="text-[#635bff]" /> Shared context
                </span>
                <span className="flex items-center gap-2">
                  <Circle size={14} className="text-cyan-500" /> Simple controls
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
