import PricingCard from "@/components/PricingCard";
import { pricingPlans } from "@/data/pricing";

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding scroll-mt-20 bg-slate-50/70">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#635bff]">
            Simple pricing
          </p>
          <h2 className="text-balance mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-[46px]">
            Start small. Scale when you are ready.
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600">
            Clear plans with no hidden fees. Choose what fits today and change as
            your team grows.
          </p>
        </div>
        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
