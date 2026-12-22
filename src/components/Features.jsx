import FeatureCard from "@/components/FeatureCard";
import { features } from "@/data/features";

export default function Features() {
  return (
    <section id="features" className="section-padding scroll-mt-20 bg-white">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#635bff]">
            Built for momentum
          </p>
          <h2 className="text-balance mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl lg:text-[46px] lg:leading-[1.12]">
            Everything you need to move faster
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-600">
            Powerful tools designed to keep your work organized, your team aligned,
            and your ideas moving forward.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
