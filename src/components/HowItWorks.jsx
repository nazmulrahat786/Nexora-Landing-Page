import { CheckCircle2, Plus, UsersRound } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create",
    description: "Create your workspace in seconds.",
    icon: Plus,
  },
  {
    number: "02",
    title: "Collaborate",
    description: "Invite your team and start working together.",
    icon: UsersRound,
  },
  {
    number: "03",
    title: "Grow",
    description: "Track progress and achieve your goals.",
    icon: CheckCircle2,
  },
];

export default function HowItWorks() {
  return (
    <section className="section-padding bg-white">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#635bff]">
            How it works
          </p>
          <h2 className="text-balance mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-[46px]">
            Simple workflow. Powerful results.
          </h2>
        </div>
        <div className="relative mt-16 grid gap-6 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-11 hidden border-t border-dashed border-slate-300 md:block" />
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article key={step.number} className="relative text-center">
                <div className="relative z-10 mx-auto grid h-20 w-20 place-items-center rounded-2xl border border-slate-200 bg-white shadow-[0_12px_35px_rgba(15,23,42,.08)]">
                  <Icon size={26} strokeWidth={1.7} className="text-[#635bff]" />
                  <span className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-slate-950 text-[9px] font-semibold text-white">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-slate-950">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
