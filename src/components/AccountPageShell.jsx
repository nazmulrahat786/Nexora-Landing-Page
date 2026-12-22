import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AccountPageShell({
  eyebrow,
  title,
  description,
  children,
}) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 px-4 py-10 sm:py-16">
      <div className="grid-pattern pointer-events-none absolute inset-0" />
      <div className="section-shell relative">
        <Link
          href="/profile"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-slate-950"
        >
          <ArrowLeft size={15} />
          Back to profile
        </Link>

        <section className="mx-auto mt-10 max-w-4xl">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#635bff]">
              {eyebrow}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
              {description}
            </p>
          </div>
          {children}
        </section>
      </div>
    </main>
  );
}
