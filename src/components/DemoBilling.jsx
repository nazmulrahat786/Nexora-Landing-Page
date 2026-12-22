"use client";

import { useState } from "react";
import { Check, CheckCircle2, CreditCard, Download } from "lucide-react";

const invoices = [
  { id: "NX-2026-004", date: "Dec 01, 2026", amount: "$19.00", status: "Paid" },
  { id: "NX-2026-003", date: "Nov 01, 2026", amount: "$19.00", status: "Paid" },
  { id: "NX-2026-002", date: "Oct 01, 2026", amount: "$19.00", status: "Paid" },
];

export default function DemoBilling() {
  const [cancelled, setCancelled] = useState(false);

  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_.72fr]">
      <section className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_20px_55px_rgba(15,23,42,.08)] sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Current demo plan
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">Nexora Pro</h2>
            <p className="mt-2 text-sm text-slate-500">
              Demo subscription · renews Jan 01, 2027
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
            <Check size={14} />
            {cancelled ? "Cancelled" : "Active"}
          </span>
        </div>

        <div className="mt-7 rounded-2xl bg-slate-950 p-5 text-white">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Demo payment method</span>
            <CreditCard size={18} className="text-[#a9a4ff]" />
          </div>
          <p className="mt-5 text-lg font-semibold tracking-[0.12em]">
            •••• •••• •••• 4242
          </p>
          <p className="mt-2 text-xs text-slate-400">Visa · expires 12/28</p>
        </div>

        <button
          type="button"
          onClick={() => setCancelled((value) => !value)}
          className={`mt-6 h-11 w-full rounded-xl border text-sm font-semibold transition ${
            cancelled
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-slate-200 text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          }`}
        >
          {cancelled ? "Restore demo plan" : "Cancel demo plan"}
        </button>
      </section>

      <aside className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_20px_55px_rgba(15,23,42,.08)] sm:p-8">
        <h2 className="text-lg font-semibold text-slate-950">Billing summary</h2>
        <div className="mt-6 space-y-4 text-sm">
          <SummaryRow label="Plan" value="Pro" />
          <SummaryRow label="Billing cycle" value="Monthly" />
          <SummaryRow label="Next payment" value={cancelled ? "Not scheduled" : "$19.00"} />
        </div>
        <div className="mt-6 border-t border-slate-100 pt-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-950">Demo total</span>
            <span className="text-xl font-semibold text-slate-950">$19.00</span>
          </div>
          <p className="mt-2 text-[11px] leading-5 text-slate-400">
            No real charge will be made. This is demonstration billing data.
          </p>
        </div>
      </aside>

      <section className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_20px_55px_rgba(15,23,42,.08)] sm:p-8 lg:col-span-2">
        <h2 className="text-lg font-semibold text-slate-950">Demo invoices</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase tracking-[0.12em] text-slate-400">
                <th className="pb-3 font-semibold">Invoice</th>
                <th className="pb-3 font-semibold">Date</th>
                <th className="pb-3 font-semibold">Amount</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 text-right font-semibold">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-slate-100 text-sm text-slate-600 last:border-0">
                  <td className="py-4 font-medium text-slate-800">{invoice.id}</td>
                  <td className="py-4">{invoice.date}</td>
                  <td className="py-4">{invoice.amount}</td>
                  <td className="py-4">
                    <span className="inline-flex items-center gap-1.5 text-emerald-600">
                      <CheckCircle2 size={14} />
                      {invoice.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <button
                      type="button"
                      aria-label={`Download ${invoice.id}`}
                      className="inline-grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-[#635bff]"
                    >
                      <Download size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-800">{value}</span>
    </div>
  );
}
