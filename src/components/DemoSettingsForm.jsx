"use client";

import { useState } from "react";
import { CheckCircle2, Save } from "lucide-react";

export default function DemoSettingsForm({ email, name }) {
  const [displayName, setDisplayName] = useState(name || "");
  const [timezone, setTimezone] = useState("Asia/Dhaka");
  const [notifications, setNotifications] = useState(true);
  const [weeklySummary, setWeeklySummary] = useState(true);
  const [saved, setSaved] = useState(false);

  const saveSettings = (event) => {
    event.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2600);
  };

  return (
    <form
      onSubmit={saveSettings}
      className="mt-8 overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_20px_55px_rgba(15,23,42,.08)]"
    >
      <div className="border-b border-slate-100 p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-slate-950">Personal details</h2>
        <p className="mt-2 text-sm text-slate-500">
          Demo preferences stored only for this browser session.
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <label className="text-xs font-semibold text-slate-700">
            Display name
            <input
              value={displayName}
              onChange={(event) => setDisplayName(event.target.value)}
              className="mt-2 h-12 w-full rounded-xl border border-slate-200 px-4 text-sm font-normal text-slate-900 outline-none transition focus:border-[#635bff] focus:ring-4 focus:ring-[#635bff]/10"
            />
          </label>
          <label className="text-xs font-semibold text-slate-700">
            Email address
            <input
              value={email || ""}
              readOnly
              className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-normal text-slate-500"
            />
          </label>
          <label className="text-xs font-semibold text-slate-700 sm:col-span-2">
            Time zone
            <select
              value={timezone}
              onChange={(event) => setTimezone(event.target.value)}
              className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-normal text-slate-900 outline-none transition focus:border-[#635bff] focus:ring-4 focus:ring-[#635bff]/10"
            >
              <option value="Asia/Dhaka">Asia/Dhaka (GMT+6)</option>
              <option value="UTC">UTC (GMT+0)</option>
              <option value="America/New_York">America/New York (GMT-5)</option>
              <option value="Europe/London">Europe/London (GMT+0)</option>
            </select>
          </label>
        </div>
      </div>

      <div className="border-b border-slate-100 p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-slate-950">Notifications</h2>
        <div className="mt-5 space-y-4">
          <ToggleRow
            label="Product notifications"
            description="Receive updates about projects and team activity."
            checked={notifications}
            onChange={setNotifications}
          />
          <ToggleRow
            label="Weekly summary"
            description="Get a demo summary of workspace progress."
            checked={weeklySummary}
            onChange={setWeeklySummary}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 bg-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <p
          role="status"
          className={`flex items-center gap-2 text-xs font-medium text-emerald-600 ${
            saved ? "opacity-100" : "opacity-0"
          }`}
        >
          <CheckCircle2 size={15} />
          Demo settings saved
        </p>
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#635bff] px-5 text-sm font-semibold text-white transition hover:bg-[#5048e5]"
        >
          <Save size={16} />
          Save changes
        </button>
      </div>
    </form>
  );
}

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <label className="flex items-center justify-between gap-5">
      <span>
        <span className="block text-sm font-semibold text-slate-800">{label}</span>
        <span className="mt-1 block text-xs leading-5 text-slate-500">
          {description}
        </span>
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-5 w-5 accent-[#635bff]"
      />
    </label>
  );
}
